'use strict';
const airTop57=scale30.cm(scale30.worktop),airQuilt57=scale30.cm(58.5);
const airKey57=scale30.cm(72),airAtlas57=52+airTop57+2.82,airBeacon57=52+airTop57+1.84;
function* sunday34(h){
 const {g,live}=h,N=0x183354,B=0x2c6183,D=0x422a30,L=0x92472b,O=0xca7641,J=0x398886,
 G=0xefad44,C=0xffefc4,W=0xfff6e4,R=0xdf3d32,S=0x92c9d2,I=0x192438;
 const egg=(q,x,y,z,w,a,d,c)=>{const o=mesh(q,unit27(18,12),c,x,y,z);o.scale.set(w,a,d);return o},
 rod=(...a)=>rod12(g,...a),box=(...a)=>cube(g,...a),soft=(...a)=>roundBox(g,...a),
 disk=(q,x,y,z,r,d,c)=>{const o=cyl(q,x,y,z,r,d,c,22);o.rotation.x=pi/2;return o},
 fix=(q,x,y,z,l=live)=>{const m=batch(q);m.position.set(x,y,z);l.add(m);return m},pair=[-1,1],
 sparkle=(p)=>spark(h.world(...p),16,0xffcc51,4),got=h.get;
 function mail(q,x,y,z,a=0){
   const v=group(q,x,y,z);v.rotation.y=a;
   cube(v,0,.053,0,3.18,.105,1.72,W);
   for(let i=0;i<11;i++)for(let k of pair)cube(v,(i-5)*.28,.113,.772*k,.18,.02,.134,i%2?R:B).rotation.y=.42;
   cube(v,1.12,.115,-.36,.51,.023,.52,J);cube(v,1.12,.14,-.36,.21,.018,.21,C).rotation.y=pi/4;
   for(let k=0;k<3;k++)cube(v,-.14,.115,k*.164-.1,1.42-.18*k,.019,.061,N);
   return v
 }
 const ids=['nib34','ink34','light34','run34','sunday34'],titles=['The stowaway','No fixed address','The keeper’s light','Special flight 07','A place for two'];
 function check(i,pts){
   const follow=h.pin===ids[i];if(!h.win(ids[i],titles[i],pts))return;
   if(follow){pin26(h,ids.find(id=>!got(id))||null);save()}
 }
 function letter(name,text,action='Fold it up'){
   talk16(name,text,{face:'note',action});
   const card=$('accept16')?.closest('.talk16');
   if(card){card.classList.add('post34');card.querySelector('.med16').innerHTML=seal34()}
 }
 const request=()=>letter('In green crayon','“Dear Captain Finch, I saved you a seat again. Could you stay for breakfast just one Sunday? I can do the landing lights. Love, Jules.”','Keep the letter');
 const reply=()=>letter('A reply in blue ink','“Dear Jules, I handed in my wings on Friday. My new Sunday route is eight steps from the stove to the table. You fly. I’ll make the toast. Love, W. Finch.”');
 // A folded corner under the mat, then two different heights on the coat rail.
 mail(g,-8.3,.13,115,-.29);
 h.action(-8.3,1,115,'Turn over the postcard',()=>letter('A postcard from Gull Rock','“To the little gull who ate my toast. If you’re looking for a lift home, I’ve left my flight bag across from the kitchen. W.F.” A tiny beak has punched two holes in the stamp.'),4.4);
 for(let [x,y,w] of [[-90,28.2,49],[-126,18.4,18]]){
   soft(x,y,11.63,w,2.38,1.09,L,.16);box(x,y+.76,11.07,w-.34,.11,.09,G);
   for(let d of [-1,1]){
    const sx=x+d*(w*.5-.77);
    disk(g,sx,y,11.05,.221,.116,G);
    box(sx,y,10.98,.265,.076,.043,D).rotation.z=.46*d;
   }
   for(let j=0;j<Math.round(w/8);j++){
     let u=x+8*(j-(Math.round(w/8)-1)/2);disk(g,u,y,11,.56,.42,D);
     rod([u,y,11],[u,y-.24,9.62],.15,G);rod([u,y-.24,9.62],[u,y+.47,9.38],.15,G);ball(g,u,y+.47,9.38,.22,G)
   }
 }
 // Flight jacket with shearling collar and stitched wings. Short matching scarf on the low peg.
 const coat=group(g,-78,27.7,9.1);
 soft(-78,27.92,9.5,.42,1.1,.5,D,.08);
 roundBox(coat,0,-5.88,0,7.24,9.97,2.21,L,.86);
 roundBox(coat,0,-10.81,0,7.01,1.25,2.08,D,.41);
 cube(coat,0,-6.13,-1.16,.13,10.3,.17,G);
 for(let k of pair){
   roundBox(coat,k*4.13,-6.1,0,2.17,9.55,2.18,L,.74).rotation.z=.185*k;
   roundBox(coat,k*5.01,-10.66,0,2.05,1.46,2.06,D,.39).rotation.z=.185*k;
   roundBox(coat,k*1.84,-1.21,-.69,4.09,1.78,2.74,C,.58).rotation.z=.38*k;
   roundBox(coat,k*2,-7.89,-1.12,2.18,2.26,.39,0x85422f,.16);
   cube(coat,k*2,-7.34,-1.39,2.28,.64,.16,O);disk(coat,k*2,-7.34,-1.49,.115,.12,G);
   for(let j=0;j<3;j++)cube(coat,1.7+k*(.72-.1*j),-3.86-j*.19,-1.182,1.01-.19*j,.127,.19,G).rotation.z=k*.22
 }
 disk(coat,1.7,-4.01,-1.32,.416,.183,G);disk(coat,1.7,-4.01,-1.45,.255,.17,B);
 for(let k of pair){
   const v=group(g,-130+k*.29,18.4,9.36+k*.29);v.rotation.z=k*.082;
   roundBox(v,0,-5,0,2.17,10.7,.39,R,.16);
   for(let d of [8.68,9.18])cube(v,0,-d,-.21,2.16,.28,.047,W);
   for(let j=-4;j<=4;j++)cube(v,j*.233,-10.56,0,.146,.63,.19,R)
 }
 egg(g,-122,18,9.27,1.83,1.47,1.31,N);egg(g,-122,17.63,8.26,1.83,.23,1.32,G);
 disk(g,-122,18.22,7.97,.52,.15,R);disk(g,-122,18.22,7.85,.29,.13,C);
 // Umbrella crock, rolled navigation charts and a long oak shoe bench.
 cyl(g,-59,3.85,8.74,2.26,7.7,J,26,1.92);h.box(-59,3.85,8.74,4.1,7.7,4.1);
 for(let y of [.32,6.76,7.5])cyl(g,-59,y,8.74,y<1?2:2.31,.22,G,26);
 for(let j=0;j<3;j++){
   const u=group(g,-60+j,7.64,j===1?8:9.4);u.rotation.z=(1-j)*.16;
   cyl(u,0,2+j*.79,0,.66,5+j*1.58,[C,S,C][j],18);cyl(u,0,2,0,.69,.74,R,18);
   cyl(u,0,4.51+j*1.58,0,.38,.045,D,18)
 }
 for(let x of [-113,-100,-88])for(let z of [6.17,10.78])h.b(x,3.66,z,.78,7.32,.78,L);
 h.b(-100.5,7.4,8.45,28.12,.82,6.42,O);box(-100.5,6.62,5.86,27,.83,.37,L);
 h.shade(-100.5,.062,8.52,37,9);
 for(let j=0;j<3;j++){
   let v=group(g,-105.5,7.83+j*.92,8.23);v.rotation.y=.06*j;
   roundBox(v,0,.46,0,9.9,.91,5.36,[B,R,C][j],.33);
   cube(v,3.31,.46,-2.685,.53,.85,.046,W)
 }
 // A scuffed overnight case. Its right clasp is sprung. A toy post gull lives behind the lining.
 const X=-95,Z=8.58;
 soft(X,2.48,Z,10.8,4.9,5.37,L,.54);h.box(X,2.44,Z,10.7,4.88,5.23);
 for(let k of pair){
   box(X+k*3.59,2.46,Z-2.68,.81,4.42,.155,D);
   soft(X+k*3.59,2.86,Z-2.81,1.04,1.28,.29,G,.08);disk(g,X+k*3.59,2.75,Z-2.99,.18,.11,D);
   for(let j=0;j<11;j++)disk(g,X+k*3.79,.57+j*.354,Z-2.77,.054,.031,O)
 }
 for(let k of pair)rod([X+k*1.12,3.74,5.93],[X+k*1.12,3.44,5.13],.135,G);
 soft(X,3.39,5.09,2.59,.34,.45,D,.13);box(X,3.02,5.89,7.47,.08,.1,O);
 const flap=new T.Group();
 roundBox(flap,0,-1.12,-.096,4.57,2.47,.23,O,.106);roundBox(flap,0,-.37,-.22,4.62,.81,.16,L,.08);disk(flap,0,-.51,-.31,.19,.13,G);
 const fold=fix(flap,X,2.64,5.88);soft(X,1.45,5.887,4.23,2.25,.111,I,.045);
 const bird=new T.Group();
 for(let k of pair){
   egg(bird,k*.327,.118,-.16,.217,.129,.33,O);
   egg(bird,k*.583,.725,.03,.199,.404,.575,S).rotation.x=-.43;
   egg(bird,k*.612,.796,.401,.152,.266,.357,N).rotation.x=-.4
 }
 egg(bird,0,.67,0,.632,.593,.678,W);egg(bird,0,1.48,-.173,.599,.556,.562,W);
 cyl(bird,0,1.08,-.1,.552,.245,R,20);
 egg(bird,-.63,.84,.315,.42,.126,.182,R).rotation.z=.48;
 for(let k of pair){
   disk(bird,k*.235,1.55,-.682,.108,.063,I);ball(bird,k*.256,1.586,-.724,.038,W);
   disk(bird,k*.418,1.35,-.549,.094,.061,0xf79968)
 }
 egg(bird,0,1.313,-.776,.247,.138,.303,G);
 cyl(bird,0,1.967,-.118,.519,.307,N,26,.437);egg(bird,0,1.852,-.56,.459,.08,.351,N);
 disk(bird,0,1.998,-.599,.131,.107,G);
 rod12(bird,[0,.64,.51],[0,.78,1.08],.066,G);
 for(let j of pair)ring(bird,.113*j,.885,1.089,.134,.043,G);
 const nib=fix(bird,X,0,5.3),env=new T.Group();mail(env,0,0,0,.178);const found=fix(env,X+3,.022,4.41);
 let doorTime=-9;
 const unlatch=()=>{doorTime=time;h.set('catch34');save();sfx('chirp:whistle');sparkle([X,1,5]);h.toast('A very small postman','Something just fell out of his bag.')};
 h.action(X,1.54,5.3,'Lift the leather flap',unlatch,4.4,()=>!got('catch34'));
 h.action(X,1.23,4,'Talk to Nib',()=>{
   if(!got('nib34'))return talk16('Nib, the post gull','“I’ve been sitting on that letter for three Sundays. It says ‘Captain Finch, somewhere over the sea.’ Where do I even start? Here, see for yourself.”',{face:'note',action:'Open it',go:()=>{check(0,375);request()}});
   if(got('sunday34'))return h.say('Nib','“There’s one crumb for each of us. I counted. Twice.”');
   if(!got('ink34'))return h.say('Nib','“Get the pink parcel through the stamp press. The carbon paper by Finch’s typewriter should tell us where to send yours.”');
   if(!got('light34'))return h.say('Nib','“Gull Rock has gone dark. Look inside the brass mail tube on the other side of the stairs.”');
   if(!got('run34'))return h.say('Nib','“First get the big red plane in the hangar flying again. Then try its little sister on the model coast.”');
   h.say('Nib','“There’s something sticking out of the drawer under the lighthouse!”')
 },4.43,()=>!!got('catch34')&&time-doorTime>.55);
 h.tick((dt,t,p)=>{
   const open=!!got('catch34'),a=clamp((t-doorTime)*1.8,0,1);
   fold.rotation.x=open?2.89*(1-(1-a)**3):0;nib.visible=open;found.visible=open&&!got('nib34');
   if(open&&(a<1||!still41(h,nib)||nib.position.z>3.73)){nib.position.set(X-.68*a,sin(pi*a)*1.66+.044*(1+sin(4*t)),5.39-a*1.67);nib.rotation.y=clamp(atan2(nib.position.x-p.x,nib.position.z-p.z),-1.2,1.2)*.77;nib.rotation.z=.065*sin(4*t);found.position.y=.023+sin(pi*a)*1.52}
 });
 yield;
 // The model coast. A cabinet-maker's 75 cm rail, stepped map cases at the east end.
 const T0=52+scale30.cm(75),E=-97;
 h.b(E,T0-.42,8,72,.84,7.42,L);
 box(E,T0-.29,4.26,72,.136,.14,G);
 for(let k=0;k<5;k++){
    const x=-125.8+k*14.4;
    h.b(x,58.12,8.21,14.31,11.85,6.81,N);h.shade(x,52.03,8.1,21,9);
    for(let j=0;j<3;j++){
      let y=54.63+j*3.51;
      soft(x,y,4.66,13.73,3.19,.47,k%2?B:0x305578,.16);
      if(!k&&!j)continue;
      box(x,y,4.39,3.51,1.04,.14,G);box(x,y,4.296,2.97,.76,.12,C);
      for(let u of pair)soft(x+u*4.72,y+.1,4.26,2.18,.45,.54,G,.22)
    }
 }
 for(let j=0;j<6;j++){
   let x=-44-j*3.09,n=j+1;
   for(let i=0;i<n;i++){
     const y=52+1.01+i*2.02;
     soft(x,y,8.29,3.03,1.98,5.82,[L,O,D][(i+j)%3],.122);
     box(x,y+.72,5.354,2.94,.113,.112,G);disk(g,x,y,5.27,.285,.28,G)
   }
   h.box(x,52+n*1.01,8.29,3.07,2.02*n,5.8)
 }
 // Jules' poster is a single painted surface behind the three-dimensional buildings.
 const dusk=new T.MeshBasicMaterial({map:tex(1536,512,(c,w,d)=>{
   const sky=c.createLinearGradient(0,0,0,d);['#193360','#656aa3','#ef8872','#ffc06f','#ffe2a3'].forEach((s,j)=>sky.addColorStop(.25*j,s));c.fillStyle=sky;c.fillRect(0,0,w,d);
   const oval=(x,y,a,b,k)=>{c.fillStyle=k;c.beginPath();c.ellipse(x,y,a,b,0,0,tau);c.fill()};
   for(let j=0;j<74;j++){
     const x=(j*473)%w,y=(j*127)%185;
     oval(x,y,j%5?1.43:6,1.4,'#fff9d3');if(j%5===0)oval(x,y,1.32,7,'#fff9d3')
   }
   oval(1176,286,110,110,'#ffe1944c');oval(1176,286,93,93,'#fff2b7');
   for(let [x,y,r] of [[187,204,99],[412,233,50],[836,168,133],[1050,329,174],[1416,214,75]]){
     oval(x,y,r,6,'#ffcbab');oval(x+.14*r,y-6,r*.62,10,'#ffc6a7');oval(x-.19*r,y-16,r*.35,17,'#ffc6a7')
   }
   c.strokeStyle='#492f55';c.lineWidth=4.1;
   for(let j=0;j<6;j++){let x=875+47*j,y=302-11*j-19*cos(j);c.beginPath();c.moveTo(x-15,y-7);c.quadraticCurveTo(x-8,y-8,x,y);c.quadraticCurveTo(x+5,y-9,x+16,y-8);c.stroke()}
   for(let j=0;j<3;j++){
     c.fillStyle=['#aa6882','#62527d','#343c6e'][j];c.beginPath();c.moveTo(-5,d+3);
     for(let x=-5;x<w+9;x+=5)c.lineTo(x,353+38*j+42*sin(.006*x+j)+13*cos(x*.024)+3*sin(x*.089));
     c.lineTo(w+4,d+3);c.fill()
   }
   c.fillStyle='#235478';c.fillRect(0,451,w,70);
   for(let j=0;j<98;j++){c.fillStyle=j%2?'#78aeb4':'#989ccb';c.fillRect(j*587%w,453+j*43%58,j%31+4,2)}
   c.fillStyle='#ffb471';for(let j=0;j<47;j++)c.fillRect(1175-64*cos(j*44),455+j,14+j%32,1.7)
 })});
 mesh(g,new T.PlaneGeometry(71,23.6),dusk,E,T0+11.81,11.31).rotation.y=pi;
 box(E,T0+23.9,11.27,72.52,.68,.78,L);box(E,T0+23.48,10.97,72,.13,.34,G);
 for(let k of pair)box(E+k*35.77,T0+11.76,11.41,.57,23.68,.89,L);
 box(E,T0+.054,7.94,71.69,.106,6.97,0x266887);
 for(let i=0;i<104;i++)box(-131+(i*7.29)%68,T0+.119,4.73+(i*2.13)%6.28,.42+(i%6)*.147,.024,.073,i%3?0x59adbb:C);
 for(let j=0;j<27;j++)box(-131+j*2.57,T0+.138,4.95,1.36,.045,.14,C);
 // Fishing village and its row of dark windows.
 const litQ=new T.Group();
 for(let j=0;j<7;j++){
   const x=-112+j*4.5,d=j%3,y=T0+.86+d*.83;
   egg(g,x,T0+.12,9.55,3.12,.91+d*.83,1.52,0x27415f);
   box(x,y+1.61,9.63,3.27,3.53,2.48,[C,0xffb570,J,W][j%4]);
   for(let k of pair){
     box(x+k*.906,y+3.91,9.68,2.36,.26,3.03,j%2?R:N).rotation.z=-k*.594;
     const px=x+k*.97;
     box(px,y+2.22,8.37,.756,.92,.11,B);cube(litQ,px,y+2.22,8.302,.63,.81,.05,flat(0xffe594));
     box(px,y+2.22,8.259,.078,.91,.07,L)
   }
   box(x,y+3.57,9.63,2.44,.73,2.49,[C,0xffb570,J,W][j%4]);
   box(x,y+4.027,9.64,1.26,.42,2.43,[C,0xffb570,J,W][j%4]);
   box(x+1,y+4.23,9.82,.47,1.61,.65,O);
   box(x,y+.82,8.28,.837,1.63,.21,N);
   h.box(x,T0+2.56+d*.42,9.46,3.68,5.12+d*.84,3.13)
 }
 const lit=fix(litQ,0,0,0);
 // Trawler with rigging and tiny red pennant.
 const trawler=new T.Group();
 cyl(trawler,0,.48,0,1.76,.91,N,20,1.16).scale.z=.39;
 cyl(trawler,0,.9,0,1.79,.17,R,20).scale.z=.401;
 cube(trawler,.42,1.49,0,1.3,1.08,1,C);cube(trawler,.42,1.62,-.52,.99,.53,.04,B);cube(trawler,.42,2.1,0,1.59,.23,1.21,R);
 cyl(trawler,-.65,2.82,0,.061,3.83,L,9);cube(trawler,-.24,4.28,0,.89,.57,.082,R);
 rod12(trawler,[-.65,3.85,0],[-1.46,1,0],.032,C);
 const boat=fix(trawler,-80,T0+.14,9.7);
 // Gull Rock. Glazed lantern room with a brass gallery and a sweeping striped lens.
 const X0=-124,F=T0+1.13;
 for(let i=0;i<7;i++)egg(g,X0+3.11*cos(i),T0+.297,9.21+sin(i)*.84,1.74,.7+.43*cos(i*2),1.18,[B,N,0x59758a][i%3]);
 cyl(g,X0,T0+.61,9,3.04,1.196,N,36,3.4);
 h.box(X0,T0+.59,9,5.96,1.18,5.69);h.box(X0,F+6.19,9,4.61,12.33,4.58);
 const column=(y,r,d,c,t=r)=>cyl(g,X0,F+y,9,r,d,c,32,t);
 for(let j=0;j<5;j++)column(1.17+j*2.34,2.44-.171*(j+1),2.343,j%2?R:W,2.44-.171*j);
 for(let j=0;j<3;j++){disk(g,X0,F+1.35+j*4.68,6.68+j*.34,.54,.25,N);disk(g,X0,F+1.35+j*4.68,6.52+j*.34,.37,.14,flat(0xffcb68))}
 column(11.68,2.67,.45,N);column(11.973,2.65,.168,G);
 for(let j=0;j<16;j++){
   let a=j*tau/16;cyl(g,X0+2.49*cos(a),F+12.56,9+2.49*sin(a),.063,1.118,N,8);
   if(j%2===0)cyl(g,X0+1.43*cos(a),F+13.73,9+1.43*sin(a),.091,3.64,N,9)
 }
 ring(g,X0,F+13.12,9,2.49,.083,N).rotation.x=pi/2;
 column(15.59,2,.36,N);column(16.51,.236,1.53,R,2.15);column(17.68,.121,1.48,N);ball(g,X0,F+18.19,9,.265,G);
 column(13.77,1.16,2.52,B);
 const lens=new T.Group();
 for(let j=-3;j<=3;j++)cyl(lens,0,.375*j,0,1.32-.018*j*j,.346,flat(abs(j)<2?0xfffac5:0xffce53),28);
 const beam=fix(lens,X0,F+13.77,9);
 disk(g,X0,F+1.35,6.43,.435,.14,N);
 const contactQ=new T.Group();disk(contactQ,0,0,0,.371,.23,G);disk(contactQ,0,0,-.13,.21,.092,flat(0xfff6c6));
 const contactLamp=fix(contactQ,X0,F+1.35,6.35);
 const rayMat=new T.MeshBasicMaterial({color:0xffea89,transparent:true,opacity:.159,depthWrite:false,side:T.DoubleSide});
 const cone=mesh(live,new T.CylinderGeometry(.39,2.61,12.9,24,1,true),rayMat,X0,F+13.77,9);
 // Hinged receiving drawer with wax seal, visible from the hall floor.
 const drawerQ=new T.Group();roundBox(drawerQ,0,0,0,6.24,2.59,1.44,L,.19);
 cube(drawerQ,0,.22,-.766,5.42,.72,.146,I);cube(drawerQ,0,.593,-.84,5.48,.134,.23,G);disk(drawerQ,0,-.61,-.785,.31,.23,G);
 const drawer=fix(drawerQ,X0,54.59,4.09);h.box(X0,54.59,3.95,6.2,2.58,1.28);
 const answer=new T.Group();mail(answer,0,0,-.57);disk(answer,0,.15,-1.29,.282,.261,R);
 const slip=fix(answer,X0,54.73,2.98);slip.rotation.x=-.284;
 yield;
 // A little floatplane turns above each unlit station until someone on the board
 // powers the next landing light. An interrupted run can always be restarted.
 const q=new T.Group();egg(q,0,0,0,2.19,.653,.598,R);
 egg(q,-.31,.47,0,.81,.56,.49,N);egg(q,-.36,.57,-.045,.637,.415,.487,S);
 roundBox(q,.04,.034,0,1.26,.19,6.67,R,.092);
 roundBox(q,1.673,.264,0,.74,.16,2.63,C,.074);egg(q,1.765,.523,0,.497,.769,.098,R);
 for(let k of pair){
   roundBox(q,.04,.053,k*2.47,1.27,.205,.42,C,.083);egg(q,-.19,-1.038,k*.76,1.58,.214,.224,G);
   for(let j of pair)rod12(q,[.51*j,0,k*.43],[.67*j,-1.041,k*.759],.064,N)
 }
 const plane=fix(q,-72,T0+1.34,8.17),wheel=new T.Group();
 egg(wheel,0,0,0,.079,.176,1.14,N);ball(wheel,0,0,0,.208,G);
 const prop=fix(wheel,-2.19,0,0,plane);
 const stations=[-72,-88,-104,-119.6],nodes=[];
 for(let x of stations){
    cyl(g,x,T0+.22,5.8,1.12,.262,N,26);cyl(g,x,T0+.395,5.8,.889,.136,G,26);
    cyl(g,x,T0+.521,5.8,.735,.121,R,24);
    const m=new T.Group();cyl(m,0,0,0,.753,.14,flat(0xffed9a),24);
    ring(m,0,.105,0,1.05,.077,flat(0xffeea1)).rotation.x=pi/2;
    nodes.push(fix(m,x,T0+.552,5.8))
 }
 let step=got('run34')?0:clamp(got('station34'),0,3),turn=-24,finishAt=-99;
 const clock=()=>time-turn,place=[-108,15,-80],release=[72,53.5,4.1],switchP=[X0,T0+1.8,5.41],
 glass=[-95,1.5,4.17],copy=[113,scale30.cm(76)+2,93],press=[118,3.75,49],drop=[X0,54.88,2.48];
 const stepsToPlane=[
  ['amnote',[69,67.1,88],'Find the key in Finch’s unsent letter on the hangar desk.'],
  ['amfuse',[62,28.1,109],'Recover the spare fuse above the Dispatch sorting boxes.'],
  ['amradio',[-92,9.2,103.5],'Fit the fuse to the radio in the departure lounge.'],
  ['amtea',[-110,17,-106],'Open the red tea caddy by the kitchen sink.'],
  ['amlibrary',[-107,airAtlas57,-72],'Take the tea to Quill on the atlas in the flight library.'],
  ['amlens',[-127,53.8,91],'Use the brass bookmark on the drawer under the bed.'],
  ['amvega',[101,airBeacon57,-51],'Fit the lens to the weather room beacon.'],
  ['amflight',[96,55.38,27],'Wind the red biplane at the end of the hangar runway.']
 ];
 const lead=i=>{
   if(i===0||i===1&&!got(ids[0]))return [got('catch34')?[X,1.23,4]:[X,1.54,5.3],!got('catch34')?'Listen for a scratching sound in the leather bag under the bench across from the kitchen.':'Speak to the tiny post gull under the bench.'];
   if(i===1)return got('ampostmark')?[copy,'Check the typewriter in Dispatch. Finch kept a copy of every address he typed.']:[press,'Catch the pink parcel in the Dispatch stamp press to get its postmark.'];
   if(i===2){
     if(!got('aerotube28')){
       const tube=h.tasks.find(t=>t.id==='aerotube28');
       return [tube.route().sub(h.world(0,0,0)).toArray(),tube.hint()]
     }
     return !got('foil34')?[release,'Check the flight log beside the upper tube. Something is clipped inside.']:[switchP,'Fit the brass feather to the model lighthouse. Climb the wooden map drawers in the west gallery.']
   }
   if(i===3){
     if(!got(ids[1]))return lead(1);
     if(!got(ids[2]))return lead(2);
     if(!got('amflight')){
       const f=stepsToPlane.find(([key])=>!got(key));
       return [f[1],f[2]]
     }
     return [[stations[step],T0+1.12,5.8],step?'Follow the little red plane on the model coast. Light '+step+' of 3 is flashing.':'Launch the floatplane on the model coast upstairs. Look for the little red plane over the map drawers.']
   }
   if(!got('run34'))return lead(3);
   if(!got('reply34'))return [drop,'Open the drawer below the lighthouse, at floor level.'];
   return [place,'Set a second place on the kitchen table. Try the chair beside the little step stool.']
 };
 for(let i=0;i<5;i++){
   const coords=[glass,copy,switchP,[-72,T0+1,5.82],place][i];
   h.task(ids[i],titles[i],()=>lead(i)[1],...coords);
   h.tasks[h.tasks.length-1].route=()=>h.world(...lead(i)[0])
 }
 h.sunday34=()=>{
   const id=ids.find(k=>!got(k)),index=h.tasks.findIndex(a=>a.id===id),count=ids.filter(k=>!!got(k)).length;
   const stamps=ids.map(k=>'<i class="'+(got(k)?'done34':'')+'"></i>').join('');
   return '<button class="mail34" '+(id?'data-act="visitQuest'+index+'"':'disabled')+'>'+seal34()+'<div><b>The Sunday Run</b><small>'+(!id?'Delivered  •  26 Finch Lane':(id===h.pin?'Tracking   •   ':'Follow   •   ')+titles[ids.indexOf(id)])+'</small></div><aside>'+stamps+'<strong>'+count+'/5</strong></aside></button>'
 };
 h.clip34=()=>{
   h.set('foil34');
   letter('First solo flight','“Jules flew over the stairs today. I caught the plane at the landing. Jules swears a tiny pilot waved.” A feather cut from thin brass holds the pages together. The engraving says “Gull Rock lamp”.',got('light34')?'Close the log':'Keep the feather')
 };
 h.trace34=()=>{
   if(!got('ampostmark'))return h.say('A faint impression','The ink has worn off. There’s a matching mark on the pink parcel. Catch it under the stamp press in Dispatch.');
   check(1,425);
   letter('Beneath the carbon paper','“Sunday mail for Captain W. Finch. Care of the keeper, Gull Rock lighthouse.” Nib glides down, stamps the envelope and squints. “He built that whole coast upstairs. Will a letter go through there?”','Address the envelope')
 };
 h.action(...switchP,'Inspect the lamp',()=>{
   if(!got('foil34'))return h.say('One empty contact','A feather-shaped gap breaks the circuit. Pencil marks on the base read “Borrowed a clip for my flight log. Sent it up the tube. J.”');
   if(got('light34'))return letter('Sundays at dawn','“The last house on the headland always blinked twice when I flew over. I only learned this year that Jules used to call the keeper and ask him to do it.”');
   check(2,560);sparkle(switchP);sfx('chirp:whistle');h.toast('Gull Rock is shining',got('amflight')?'The little floatplane can fly.':'Try the big biplane in the hangar.')
 },4);
 for(let i=0;i<stations.length;i++){
   const x=stations[i],p=[x,T0+.82,5.81];
   h.action(...p,i?'Light the runway':'Fly the mail',()=>{
     if(!i&&!(got('ink34')&&got('light34')&&got('amflight'))){
       const hint=lead(3)[1];return h.say('An empty mailbag',hint)
     }
     if(clock()<.65)return;
     if(i===3){
       finishAt=time;step=0;h.set('station34',0);check(3,710);h.toast('One letter coming back!','Check the drawer beneath the lighthouse.');sparkle(drop)
     }else{
       step=i+1;
       if(!i)h.toast('Lead the way','Run along the model coast and press the flashing lights.')
     }
     turn=time;if(!got('run34')){h.set('station34',step);save()}sfx('button');sparkle(p)
   },3.26,()=>step===i&&(i===0?time-finishAt>4:true))
 }
 h.action(...drop,'Pull the brass handle',()=>{
   if(!got('run34'))return letter('Gull Rock mail','A pencilled arrow points up. “Wait for the last landing light before collecting replies.”');
   if(!got('reply34')){h.set('reply34');sfx('star');save()}
   reply()
 },4.03);
 h.tick((dt,t,p)=>{
   const light=!!got('light34'),end=!!got('run34'),age=t-turn,fin=t-finishAt;
   const arriving=fin<4,u=clamp(age/1.88,0,1),blend=u*u*(3-2*u);
   beam.visible=cone.visible=contactLamp.visible=light;
   if(light){
      const a=sin(t*1.56)*.129-.043;
      cone.rotation.set(0,-a,pi*.5,'YXZ');cone.position.set(X0+6.45*cos(a),F+13.77,9+6.45*sin(a));
      beam.scale.x=beam.scale.z=.98+.048*sin(4.8*t)
   }
   lit.visible=end;boat.rotation.z=.057*sin(t*1.46);boat.position.y=T0+.133+.088*sin(2*t);
   slip.visible=end&&!got('reply34');slip.position.z=2.96+1.13*(1-clamp(fin*2,0,1));
   drawer.position.z=4.09-(slip.visible?.36:0);
   const active=!!(got('light34')&&got('ink34')&&got('amflight'));
   nodes.forEach((m,j)=>m.visible=active&&(arriving||j<step||j===step&&sin(t*6)>.03));
   if(step){
     const start=stations[step-1],dx=stations[step]-start;
     plane.position.set(start+dx*blend+.42*sin(3*t)*blend,T0+1.39+min(1,step-1+u*2)*3.62+sin(pi*u)*3.02+sin(3*t)*.152,8.16-1.42*min(1,step-1+u*2));
     plane.rotation.set(.13*sin(3*t),-.12,.218*sin(2*pi*u))
   }else if(arriving){
     const a=fin/4,v=a*a*(3-2*a);
     plane.position.set(mix(stations[3],stations[0],v),T0+mix(5,1.4,v)+sin(a*pi)*8.29,6.74+v*1.42);
     plane.rotation.set(.24*sin(tau*a),pi*(clamp(a*6,0,1)+clamp(a*6-5,0,1)),.176*sin(a*tau),'YXZ')
   }else{plane.position.set(-72,T0+1.405+.072*sin(3*t),8.16);plane.rotation.set(0,0,.04*cos(t*3))}
   prop.rotation.x+=dt*(step||arriving?29:1.2)
 });
 // Dinnerware materializes only after Jules' letter comes back. Keep a third
 // toy-sized saucer with a crumb by the fruit bowl. The reply stays readable.
 h.breakfast34=()=>{
   const tray=new T.Group(),x=-108,z=-80,y=13.895;
   cyl(tray,0,.138,0,2.213,.255,W,34);cyl(tray,0,.274,0,1.964,.061,J,32);
   cyl(tray,0,.323,0,1.827,.057,W,32);
   roundBox(tray,0,.559,0,2.08,.414,2.12,0x98441d,.18);roundBox(tray,0,.715,0,1.84,.174,1.84,0xffc978,.078);
   roundBox(tray,-.153,.892,.076,.851,.207,.64,G,.059).rotation.y=.37;
   for(let k of pair)egg(tray,k*.41,.643,-.81,.673,.198,.42,0xffc978);
   cyl(tray,-3.85,.92,1.35,.822,1.832,R,24,.684);
   cyl(tray,-3.85,1.85,1.35,.793,.07,C,24);cyl(tray,-3.85,1.902,1.35,.69,.046,D,24);
   ring(tray,-4.58,1,1.35,.446,.105,R);
   for(let j=0;j<13;j++)ball(tray,-3.85+.795*sin(j*tau/13),1.358,1.35+.795*cos(j*tau/13),.063,W);
   mail(tray,10.96,.024,11.93,-.153);
   cyl(tray,7,.103,1.73,.664,.128,W,24);cyl(tray,7,.182,1.73,.536,.06,B,24);ball(tray,7,.281,1.73,.154,G);
   const m=fix(tray,x,y,z,h.live);m.visible=!!got('sunday34');
   h.action(...place,'Set a second place',()=>{
      check(4,975);m.visible=true;sparkle(place);
      letter('Sunday, 8 in the morning','Two pieces of toast. Two chairs pulled out. Beside the fruit bowl, a third place set on a thimble lid. On the envelope, a tiny webbed footprint in marmalade.','Save a crumb for Nib')
   },4.23,()=>!!got('reply34')&&!got('sunday34'));
   h.action(-97,14.71,-68,'Read Finch’s reply',reply,4,()=>!!got('sunday34'))
 };
}
function seal34(){
 return '<svg viewBox="0 0 88 88" width="69" height="69" aria-hidden="true"><rect x="3" y="3" width="82" height="82" rx="9" fill="#fff1d6" stroke="#101d3b" stroke-width="4" stroke-dasharray="5 3"/><rect x="10" y="10" width="68" height="68" rx="3" fill="#306789"/><circle cx="54" cy="37" r="18" fill="#ffca08"/><path d="M11 58 Q24 52 39 58 T77 58V77H11" fill="#14e4ff"/><path d="M10 66L19 53L46 51L64 68L10 74" fill="#101d3b"/><path d="M25 54L29 27H42L46 54" fill="#fff1d6"/><path d="M26 44L27 36H43L45 44M23 25L36 15L48 25" fill="#ff4b54"/><path d="M23 26H48V29H23Z M33 54V47H38V54" fill="#101d3b"/><path d="M51 49Q57 43 62 49Q68 42 74 46" fill="none" stroke="#fff1d6" stroke-width="2.8"/></svg>'
}

function* velvetDoors42(h){yield* pilotDoors41(h)}
function* pilotDoors41(h){
 const slides=h.slides39||[],hand={x:0,y:0,z:0,weight:0};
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
     const occupant=b.p,a=d.axis,n=d.side?'x':'z',limit=d[n],mid=d.side?d.start:d.y?-11:-7;
     const resident=abs(occupant.y-d.y)<17,present=p.y>=d.y-3.45&&p.y<d.y+39.5;
     const trigger=clamp(6.5+.51*(b.speed||0),13.8,25.5);
     const near=(q,w,H)=>abs(q[a]-mid)<w&&abs(q[n]-limit)<H;
     if(resident&&near(occupant,16,trigger)||present&&near(p,ride?15:11,ride?25:15)||h.pet47&&abs(h.pet47.level-d.y)<5&&near(h.pet47.at,12,15)||mate?.enabled&&abs(mate.p.y-d.y)<17&&near(mate.p,16,24)||enabled&&abs(owner.p.y-d.y)<17&&near(owner.p,16,24))d.hold=t+2.38;
     if(resident&&d.u<.78&&near(occupant,10,trigger+3.2)){
       const delta=occupant[n]-limit,k=d.leaf.position[a]+(d.side?Math.sign(d.start-d.park)*6.64:d.y?-5.79:2.34);
       const w=clamp((trigger+3.2-abs(delta))/3.2,0,1)*clamp((.78-d.u)*4,0,1)*clamp((10-abs(occupant[a]-k))/4,0,1);
       if(w>hand.weight){b.doorHand=hand;hand.weight=w;hand[n]=limit+Math.sign(delta)*.89;hand[a]=k;hand.y=d.y+(d.side?16.89:15)}
     }
     const want=d.hold>t?1:0;
     if(!installed){d.u=want;d.place(want);continue}
     if(want===d.u){d.motion=0;continue}
     const sign=want?1:-1,step=dt*(sign>0?2.05:1.29);
     const next=clamp(d.u+step*sign,0,1),q=next*next*(3-2*next);
     const m=mix(d.start,d.park,q);
     const pinches=(v,r)=>abs(v[n]-limit)<r+.68&&abs(v[a]-m)<r+d.full/2&&abs(v[a]-m)<abs(v[a]-d.leaf.position[a]);
     if(present&&pinches(p,ride?1.88:.56)||resident&&pinches(occupant,4.78)||mate?.enabled&&abs(mate.p.y-d.y)<17&&pinches(mate.p,4.78)||enabled&&abs(owner.p.y-d.y)<17&&pinches(owner.p,4.78))continue;
     if(d.motion!==sign){
       d.motion=sign;if(t-d.snd>.4&&d.start!==-3){roll(d,p,true);d.snd=t}
     }
     d.u=next;d.place(q);
     if(d.u===want){d.motion=0;if(d.start!==-3)roll(d,p,false)}
   }
   installed=!!enabled
 }
 h.doors39={tick,holes:[],slides};
 yield
}

function* shellPilot37(h){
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
 const orbGeo=unit27(16,9);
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
 const half=39-scale30.cm(scale30.gallery);
 // Return flights share a 20 cm central well. Their outer handrails meet
 // the edge of the gallery, keeping both walkways free of corner posts.
 const gap33=scale30.cm(10), width33=half-gap33, axis33=(half+gap33)/2;
 const floorMat=air?11:8;
 function floor(x0,x1,z0,z1,y,solid=true,material=floorMat){
  let x=(x0+x1)*.5,z=(z0+z1)*.5,w=x1-x0,d=z1-z0;
  if(solid){b(x,y-1.1,z,w,1.8,d,cream);h.box(x,y-1,z,w,2,d)}
  if(y===0&&x0===-150&&z0===-13&&z1===13)return splitFloor50(sheet,x0,x1,z0,z1);
  sheet(x,y+.017,z,w,d,0,material,true,0,min(1,w/108),0,min(1,d/110))
 }

 // Cabin and hangar walls follow the building. Finish the floors continuously
 // all the way to each threshold. There is a single upper floor with two holes.
 b(0,-1.12,0,302,1.76,252,honey);h.box(0,-1,0,302,2,252);
 b(0,103,0,302,2,252,cream,true);
 const planks=(a,z,b,d,y,mat=11)=>{
   const n=Math.ceil((b-a)/113),m=Math.ceil((d-z)/115);
   for(let i=0;i<n;i++)for(let j=0;j<m;j++)floor(mix(a,b,i/n),mix(a,b,(i+1)/n),mix(z,d,j/m),mix(z,d,(j+1)/m),y,!!y,mat)
 };
 planks(-150,-125,-25,-13,0,10);
 planks(-25,-125,39,-60,0,11);planks(-25,-60,25,-13,0,10);
 planks(25,-60,39,-13,0,11);planks(39,-125,150,-13,0,10);
 planks(-150,-13,150,13,0,11);
 planks(-150,13,39,125,0,9);planks(39,13,150,125,0,8);
 planks(-150,-125,150,-103.25,52);
 planks(-150,-103.25,-28,-63.75,52);planks(35,-103.25,150,-63.75,52);
 planks(-150,-63.75,150,13,52);
 planks(-150,13,-39,125,52,11);
 planks(-39,13,150,33,52,9);
 planks(-39,33,-half,101,52,9);planks(half,33,150,101,52,9);
 planks(-39,101,150,125,52,9);
 sheet(0,.076,22,16,35,0,13,true);sheet(0,52.083,113,24,15,0,13,true);
 for(let y of [0,52])for(let j of [-1,1])sheet(83*j,y+.077,0,12,70,pi/2,13,true);
 yield;
 // Tangent u points camera-right when viewing the surface from the room, v points in.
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
    rect(u,4.24,1.087,w,8.48,.113,panelColor);rect(u,.77,1.274,w,1.54,.44,wood?0x552c24:id===5?navy:bone);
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
      rect(u+f*(d+.37),18,1.59,.89,36,1.59,dark,true);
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
   rect(u,25,.74,.61,28,.82,cream);
   rect(u,26.2,.86,width,.71,.88,cream);
   rect(u,36.96,.86,width,.34,.64,cream);
   windows.push([X(u,2.42),y+38.2,Z(u,2.42),a,width-3.25,38,40]);
   sunspots.push([X(u,1.5),y,Z(u,1.5),a,width-3.25]);
   if(id===8&&width>18){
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
 // Room-side hinges sit just proud of the trim. A full 180 degree swing
 // takes place in the bedroom or study, never over a gallery or its rail.
 // The pair at the club has half the turning radius to clear its race table.
 // Pilot-house pocket doors. Bake their panels once, separately from
 // fixed trim, and move the same collision box used by aim and sight rays.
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
   const axis=41.4, offset=.46, angleZ=f*hand, pin=61*f-angleZ*span/2;
   const X=v=>s*(axis+offset+v),Z=t=>pin-angleZ*t;
   const panel=(t,a,v,w,H,d,k,solid=false)=>b(X(v),y+a,Z(t),d,H,w,k,solid);
   const size=span/(paired?2:1),mid=size*.5,stile=paired?.86:1.2,wood=stained29,
    paint=air?(id===3?0x224568:0x418eab):id===0?0x2c695c:id===5?0x2b4755:id===4?0x772e28:id===6?0x984633:0x814e35;
   b(X(0),y+37.54,69,1.51,1.26,34.6,wood);
   b(X(.42),y+37.59,69,.83,.41,34.52,brass);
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
   let latch=1.36;
   for(let v of [-1,1]){
    panel(latch,16.08,v*.552,1.28,3.93,.176,bronze);
    panel(latch,16.09,v*.676,1.09,3.74,.104,brass);
    panel(latch,15.29,v*.756,.19,.74,.076,dark);
    orb(X(v*.793),y+15.49,Z(latch),.094,.24,.24,black);
    if(v<0){panel(latch,17,-.759,.47,1.49,.08,dark);continue}
    panel(latch,16.89,v*.89,.32,.35,.45,bronze);
    orb(X(v*1.21),y+16.89,Z(latch),.45,.54,.54,brass)
   }
   slide41(first,y,X(0),61,Z(mid),16.19,true)
  }
 }
 const span=(sign,start,end)=>sign>0?[start,end]:[-end,-start];
 for(let upper=0;upper<2;upper++){
  let y=upper*52;
  for(let index=0;index<4;index++){
   let sx=index%2?1:-1,sz=index<2?-1:1,id=index+upper*4;
   if(v36&&(id===2||id===6))facade(sx*150,0,-sx*pi/2,y,id).fill(...span(sx*sz,13,124));
   else facade(sx*150,0,-sx*pi/2,y,id).windowAt(...span(sx*sz,13,124),69*sx*sz);
   let faceZ=facade(0,125*sz,sz>0?pi:0,y,id);if(court&&[4,5,7].includes(courtLayout27(h.role)[id])||!court&&air&&[2,6].includes(id))faceZ.fill(...span(-sx*sz,39,151));else faceZ.windowAt(...span(-sx*sz,39,151),-95*sx*sz);
   yield
  }
  // End windows of the gallery. The front door and service hatch on the
  // lower storey never share wall segments with a window or its trim.
  const front=facade(0,125,pi,y,8),end=facade(0,-125,0,y,8),left=facade(-150,0,pi/2,y,8),right=facade(150,0,-pi/2,y,8);

  if(upper)end.windowAt(-39,39,0,39);
  else{
   // A half-glazed marine rear door and two narrow fixed sidelights.
   end.windowAt(-39,-11,-26,12);end.windowAt(11,39,26,12);
   end.fill(-11,11,36);end.door(0);
   const R=end.rect;
   R(0,17.98,.14,21.8,35.96,1.25,heroColor,true);
   R(0,9.81,.86,18.57,16.2,.18,navy);R(0,9.81,1.03,17.29,15.05,.25,0x247a83);
   R(0,26.36,.89,18.47,14.38,.29,brass);R(0,26.36,1.12,17.4,13.33,.27,0x336b82);
   for(let s of [-1,1]){
    R(s*4.41,26.36,1.294,8.16,12.86,.14,0x7db7bc);
    for(let j=0;j<3;j++)R(s*4.42,22+j*4.25,1.39,8.36,.3,.17,cream)
   }
   R(0,26.36,1.48,.55,13.8,.24,cream);
   R(8.41,16.43,1.41,1.73,3.65,.5,bronze);
   orb(8.41,16.43,-122.71,.83,.83,.78,brass);
   sheet(0,.073,-116.85,21.12,9.82,0,13,true);
   for(let d of [-1,1])R(d*10.92,18,-.63,.42,36,1.43,navy);
   R(0,17.92,-1.01,21.75,35.83,.91,0x20587a);
   R(0,26.3,-1.58,18.1,14.83,.38,0x91c8c9);
   R(0,26.3,-1.89,.54,15.02,.26,white);R(0,26.3,-1.91,18.32,.57,.3,white)
  }
  left.windowAt(-13,13,0,14);
  if(upper){
   if(v36)front.fill(-39,39);else front.windowAt(-39,39,0,37);right.windowAt(-13,13,0,14)
  }else{
   front.fill(-39,-11);front.fill(11,39);front.fill(-11,11,36);
   front.door(0);threshold43(h,true,0,0,124.5,36);
   for(const s of [-1,1])front.lamp(18.12*s,25);
   front.spots(0,25.96,4,26,27,.14);
   h.box(0,18,122.76,20.68,36,2.51);
   sheet(0,.082,115.8,19.95,9,0,13,true);
   if(court||v36)right.windowAt(-13,13,0,14);
   else{
    // Damaged skirting and a crumbling plaster edge. The recess has depth,
    // with no luminous marker and no miniature hardware on the wall.
    right.fill(-13,-4.2);right.fill(4.2,13);right.fill(-4.2,4.2,7.5,50);
    const H=right.rect;
    H(0,3.72,-3.9,9.4,7.7,.41,0x201627);
    H(0,3.82,-3.12,8.51,7.65,.48,0x291d30,true);
    for(let f of [-1,1]){
     H(f*4.24,3.69,-1.49,.64,7.42,3.34,dark);
     H(4.13*f,4.87,.61,.57,4.96,1.86,oak).rotation.x=.1*f
    }
    const lip=air?[4.29,5.72,5.21,6.18,5.15,5.7,3.83]:[3.63,5.61,6.31,5.76,5.94,4.12,3.21];
    for(let i=0;i<7;i++){
     let z=-3.6+i*1.2,t=lip[i];
     H(z,(7.6+t)/2,.19,1.221,7.6-t,1.79,bone);
     H(z,t,.22,1.21,.42,1.57,honey).rotation.x=i%2?.26:-.21;
     if(i%2)H(z-.14,.14,2.33+.45*i,1.39,.24,.85,oak).rotation.y=i*.66
    }
    H(0,7.95,1.19,8.42,.93,.23,cream);H(0,8.51,1.25,8.59,.73,.58,heroColor);
    h.shade(146,.011,0,10,11,.8)
   }
  }
  yield
 }
 // A carved balustrade is backed by a single solid per straight run. Its
 // bearings meet end-to-end. The only breaks are the widths of actual stairs.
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

 // The compass court opens across to the upright piano. Behind it the loading
 // hooks hide the flight bag. Finch's loft runs along the eastern wall.
 const outlines37=[[],[]];
 const bulkhead=(along,w,l,r,y,front,back,opening=0,width=0)=>{
   const plus=facade(along?0:w,along?w:0,along?0:-pi/2,y,front);
   const minus=facade(along?0:w,along?w:0,along?pi:pi/2,y,back);
   plus.join(l,r,false,opening,width);
   minus.join(-r,-l,true,-opening,width);
   const shadow=(a,b)=>{
     if(b-a>1)outlines37[y>0?1:0].push([along?(a+b)/2:w,along?w:(a+b)/2,b-a,along?0:pi/2])
   };
   if(!width)shadow(l,r);else{shadow(l,opening-width/2);shadow(opening+width/2,r)}
 };
 const edge=(x,z,y,k=navy)=>{
   b(x,y+24.95,z,2.82,49.9,2.83,k,true);
   for(const [u,v,d,c] of [[.8,1.6,3.6,oak],[2.1,1.02,3.23,brass],[43.59,.4,3.47,brass],[45.9,3.94,3.61,k],[48.42,1.09,4,brass]])b(x,y+u,z,d,v,d,c)
 };
 // Piano side. A coat wall extends slightly past the end of the shoe bench.
 bulkhead(true,13,-149,-49,0,2,8);edge(-49,13,0,0x185363);
 bulkhead(false,-39,86,124,0,2,8);edge(-39,86,0,0x185363);
 // Partial pantry return supports a row of vintage prints.
 bulkhead(true,-13,-149,-116,0,8,0);edge(-116,-13,0);
 // Old office. The family's one quiet room off the public floor has an
 // operating door and an inset work alcove. The sunroom opposite is open.
 bulkhead(true,13,40,149,0,3,8);
 bulkhead(false,39,12,124,0,8,3,61,16);roomDoor30(1,1,0,3,16);
 edge(39,13,0);
 // Metal whistle vent above the winter garden. The lower lintel flows into
 // the row of greenhouse ribs. No wall runs under it.
 b(95,46.53,-13,107.8,3.21,1.62,0x25625d);
 b(95,44.79,-13,107.93,.47,1.79,brass);
 for(let x of [43,146])edge(x,-13,0,0x25625d);
 for(let x of [40.3,146.8])for(let j=0;j<2;j++)b(x+(x<60?j:-j),22.7,-12.02,.76,44.9,.84,0x28665c);
 // Full-width sleeping wing with independent access. Under the drawing tables
 // opposite, the open corridor bends around low chart partitions.
 bulkhead(true,13,-149,-40,52,6,8);
 bulkhead(false,-39,12,124,52,6,8,61,16);roomDoor30(-1,1,52,6,16);edge(-39,13,52);
 const screen=(x,X,z,y,H,col)=>{
    b((x+X)/2,y+H/2,z,X-x,H,2,col,true);
    for(let d of [-1,1]){
      b((x+X)/2,y+6.09,z+d*1.05,X-x,12.18,.18,stained29);
      b((x+X)/2,y+12.16,z+d*1.17,X-x,.36,.36,brass);
      b((x+X)/2,y+1.04,z+d*1.17,X-x,2.08,.41,dark)
    }
    for(let q of [x,X]){
      b(q,y+(H+.96)/2,z,2.56,H+.96,2.65,dark,true);
      b(q,y+H+.98,z,2.87,.56,2.94,brass);
      orb(q,y+H+1.97,z,.87,.93,.87,glass)
    }
    b((x+X)/2,y+H+.54,z,X-x,.95,2.31,honey);
    outlines37[1].push([(x+X)/2,z,X-x,0])
 };
 // The reader’s screens leave an opening between the books and the globe.
 screen(-149,-114,-13,52,39,0x6a4535);screen(-76,-46,-13,52,44,0x6a4535);
 // A short half-enclosure shields instruments from the practice runway.
 screen(44,78,-13,52,40,0x224366);screen(111,146,-13,52,40,0x224366);
 screen(44,119,13,52,42,0x417181);
 // Loft roof. Open steel bowstrings over both ends of one studio. The red
 // rivets, tension rods and side struts all attach to the roof frame.
 for(let zz of [-112,-47,43,107]){
   for(let s of [-1,1]){
     const foot=93+52*s;
     b(foot,99.23,zz,2.8,5.32,2.82,navy);
     b(foot,96.75,zz,3.3,.58,3.36,brass)
   }
   b(93,97.23,zz,104,1.42,1.22,navy);
   for(let j=-5;j<5;j++){
     let u=93+10*j;
     beam([u,97.36,zz],[u+5,101.63,zz],.64,heroColor);
     beam([u+5,101.63,zz],[u+10,97.36,zz],.64,heroColor);
     for(let s of [-1,1])orb(u,97.21,zz+.67*s,.38,.38,.17,brass)
   }
 }
 yield;
 // Service core. Both pocket doors slide along a reveal clear of the world
 // outside. The stationary laundry and shower sit below the pilot's cabin.
 for(let y of [0,52]){
   const room=y?6:1;

   bulkhead(true,-60,-26,26,y,room,8);
   bulkhead(false,-25,-59,-14,y,8,room);
   bulkhead(false,25,-59,-14,y,room,8);
   if(y)bulkhead(true,-13,-26,26,y,8,room,-11,16);
   else{
     bulkhead(false,5,-59,-14,0,1,3);
     bulkhead(true,-13,-26,5,0,8,1,-7,16);
     // High lintel and jambs leave the passage to the machines unobstructed.
     b(15,44.1,-13,20,11.8,2,heroColor,true);b(15,38.56,-13,20,.8,2.66,brass);
     // Shutter leaves gathered against the jambs. The brass catches and
     // slats have their own faces clear of the opening and the cross rail.
     b(15,37.73,-11.71,20.27,.89,1.03,brass);
     for(let k of [-1,1]){
       const x=15+k*7.36;
       b(x,18.65,-12.81,2.53,36.97,3.61,0x265467,true);
       for(let leaf of [-1,1]){
         const q=x+.69*leaf;
         b(q,18.65,-10.99,1.12,36.87,.38,0xf5ecdb);
         for(let i=0;i<15;i++)b(q,3.29+2.18*i,-10.72,.84,1.41,.23,0x438897)
       }
       b(x-k*.63,16.17,-10.37,.43,3.31,.64,brass)
     }
     for(const x of [5,25])b(x,19.14,-13,2.21,38.28,2.13,navy,true)
   }
   const center=y?6:-19.29,w=y?16.16:8.18;
   for(let j=0;j<(y?1:2);j++){
      const d=-11.09+j*1.16,k=y?0x1b4559:j?cream:0x39877a;
      const first=g.children.length;
      b(center,y+18.01,d,w,35.6,.9,k);
      for(let s of [-1,1]){
        b(center+s*(w/2-.39),y+18,d+.51,.74,35.33,.29,stained29);
        b(center,y+25+7.33*s,d+.53,w-.87,.83,.23,oak)
      }
      if(y){
        for(let [z,r,col] of [[.51,5.9,brass],[.71,5.53,navy],[.92,4.8,0x77beca]]){
          cylY(center,y+25,d+z,r,.26,col,32).rotation.x=pi/2
        }
        for(let n=0;n<12;n++)orb(center+5.39*sin(n*pi/6),y+25+5.39*cos(n*pi/6),d+.97,.18,.18,.09,white)
      }
      b(center+(y?-5.79:2.34),y+15,d+.77,.68,3.1,.35,brass);
      for(let s of [-1,1]){
         b(center+s*(w/2-1),y+37.72,d,.42,4.62,.44,bronze);
         cylY(center+s*(w/2-1),y+39.75,-9.54,.72,.37,brass,18).rotation.x=pi/2
      }
      slide41(first,y,y?-11:j?-3:-11,d,center,w,false)
   }
   const barCenter=y?-2.39:-10.7;
   b(barCenter,y+39.72,-10.46,y?35.22:28.17,1.33,1.54,navy);
   for(const x of [-25,25]){
     for(const z of [-59.8,-13.11])edge(x,z,y);
     for(const z of [-27,-47]){
       b(x+Math.sign(x)*1.21,y+39.58,z,.41,10.22,11.77,navy);
       for(let j=0;j<6;j++)b(x+Math.sign(x)*1.44,y+35.86+1.43*j,z,.27,.64,9.92,brass)
     }
   }
   for(const x of y?[0]:[-9,15]){
     cylY(x,y+49.53,-33,3.48,.87,navy,20);
     cylY(x,y+48.93,-33,3.26,.47,glass,20)
   }
 }
 yield;
 if(sky34){
  // An open light court framed by a continuous teak and lacquer balustrade.
  const deep=0x1b3756,teal=0x286873, gilt=0xf1b849, poppy=0xc64339,
    maple=0xd98242, parchment=0xffecbe,rouge=0xbc3e34;
  for(let s of [-1,1]){
   const x=s*half;
   h.shade(x+s*1.64,52.052,67,3.21,81,.38);
   rail(x,33,x,101);
   for(let z of [33,67,101])post(x,52,z);
   for(let [y,w,t,c] of [[50.75,1.75,2.45,deep],[49.44,1.91,.39,gilt],[48.11,2.32,2.42,teal],[46.91,2.64,.48,deep]]){
    b(x,y,67,w,t,68,c)
   }
   for(let z of [33,101]){
    for(let a of [-1,1])b(x+a*.88,47.81,z+Math.sign(67-z)*2.6,.28,1.92,3.17,deep);
   }
   for(let z of [33,101]){
    // Fluted corner piers spring into the curved gallery supports.
    h.shade(x,.045,z,11.5,11.5,.61);
    b(x,22.96,z,2.5,45.92,2.5,parchment,true);
    for(let q of [-1,1]){
     b(x+q*1.28,22.54,z,.18,36.27,.79,maple);
     b(x,22.54,z+q*1.28,.79,36.27,.18,maple)
    }
    for(let [Y,H,W,K] of [[.5,1,3.91,deep],[2.44,2.93,3.4,teal],[4,.31,3.52,gilt],[41.51,.55,2.99,gilt],[43.22,2.9,3.43,teal],[44.98,.62,4.12,deep],[46,1.5,4.35,maple]]){
     b(x,Y,z,W,H,W,K)
    }
    for(let axis of [0,1]){
     const dx=axis?0:-s,dz=axis?Math.sign(67-z):0;
     const arc=(t,dy)=>[x+dx*(10-10*cos(t)),36.42+9.84*sin(t)+dy,z+dz*(10-10*cos(t))];
     for(let n=0;n<7;n++){
      let a=pi*n/14,u=a+pi/14;
      beam(arc(a,0),arc(u,0),1.29,deep);
      beam(arc(a,.93),arc(u,.93),.69,gilt);
     }
    }
   }
  }
  for(let z of [33,101]){
   rail(-half,z,half,z);post(0,52,z);
   for(let [y,w,t,c] of [[50.75,1.61,2.45,deep],[49.44,1.73,.39,gilt],[48.11,2.24,2.42,teal],[46.91,2.52,.48,deep]])
     b(0,y,z,half*2,t,w,c);
   for(let s of [-1,1])for(let q=0;q<3;q++)
    b(0,48.03,z+s*1.148,16-q*3,.18,.18,gilt).position.y+=q*.43-.4;
   for(let s of [-1,1])b(0,48.07,z+1.26*s,1.43,1.43,.29,rouge).rotation.z=.785
  }
  yield;
  // Marquetry compass rose. One flat disk, with the north pointer toward the stair.
  const dial=tex(768,768,(c,W,H)=>{
   c.translate(384,384);
   function circle(r,k){c.fillStyle=k;c.beginPath();c.arc(0,0,r,0,2*pi);c.fill()}
   const navy='#193753',ivory='#ffebbc',gold='#e59d4b',blue='#346078',rust='#ba4433';
   for(let [r,k] of [[385,navy],[375,gold],[371,ivory],[367,navy],[308,gold],[303,ivory],[297,blue],[292,ivory],[245,gold],[241,ivory],[178,gold],[174,ivory]])circle(r,k);
   for(let i=0;i<96;i++){
    c.save();c.rotate(i*pi/48);const l=i%3===0?32:13;
    if(i%24&&i%24!==1&&i%24!==23){c.fillStyle=i%3===0?ivory:gold;c.fillRect(-2,-360,4,l)}
    else if(i%24===0){c.fillStyle=ivory;c.font='bold 44px Georgia';c.textAlign='center';c.fillText("NESW"[i/24],0,-322)}
    c.restore()
   }
   for(let j of [1,2,4])for(let i=0;i<16;i++){
    if(i%4===0?j!==4:i%2===0?j!==2:j!==1)continue;
    const n=j===4?290:j===2?226:174,w=34+j*8;
    c.save();c.rotate(i*pi/8);
    for(let s of [-1,1]){
     c.fillStyle=s>0?(j===4?gold:ivory):i===0?rust:j===1?blue:navy;
     c.beginPath();c.moveTo(0,-n);c.lineTo(w*s,-w);c.lineTo(0,0);c.closePath();c.fill();c.strokeStyle=navy;c.lineWidth=3;c.stroke()
    }
    c.restore()
   }
   circle(48,navy);circle(41,gold);circle(32,rust);circle(21,ivory);
   const rng=seed8(6077);
   for(let i=0;i<650;i++){c.fillStyle=rng()<.5?'#ffe6990c':'#6436080a';c.fillRect(-384,rng()*768-384,768,.4+2*rng())}
  });
  const disk=mesh(g,new T.CircleGeometry(21.17,72),new T.MeshLambertMaterial({map:dial}),0,.089,67);
  disk.rotation.x=-pi/2;
  // High transom. Beaded brass sunrays run out to the muntins.
  for(let j=0;j<11;j++){
   const a=pi*j/10,d=Math.min(17.7/(abs(cos(a))+.001),10.34/(sin(a)+.001));
   beam([0,78.36,123.48],[d*cos(a),78.36+d*sin(a),123.48],.39,gilt);
  }
  for(let [z,r,k] of [[123.22,4.3,deep],[122.98,3.9,gilt],[122.71,3.17,flat(0xffe983)]]){
   cylY(0,78.31,z,r,.28,k,28).rotation.x=pi/2
  }
  // Paired laminated ribs and keystones at the roof of the double-height space.
  for(let z of [32,102]){
   for(let s of [-1,1]){
    for(let i=0;i<11;i++){
     const P=(j,d)=>{const f=j/11;return [37.95*s*f,99.73-6*f**3+d,z]};
     beam(P(i,0),P(i+1,0),1.96,stained29);
     beam(P(i,-1.12),P(i+1,-1.12),.44,gilt)
    }
    b(36.46*s,97.59,z,2.09,8.78,2.1,stained29);b(36.46*s,93.39,z,3.78,1.38,2.6,heroColor);
    b(36.46*s,92.42,z,3.62,.58,2.54,gilt)
   }
   b(0,100.18,z,3.71,3.64,2.87,deep);
   for(let s of [-1,1])b(0,99.91,z+s*1.44,1.68,1.68,.37,gilt).rotation.z=pi/4
  }
  b(0,101.09,67,2.78,1.81,68,stained29);
  for(let s of [-1,1])b(s*1.19,100.11,67,.36,.29,68,gilt);
  // A linen airship lantern floats from the ceiling on two brass hangers.
  const ship=new T.Group();ship.position.set(0,72,67);g.add(ship);ship.rotation.y=.32;
  function hull(x,y,z,w,t,d,k){mesh(ship,unit27(32,18),k,x,y,z).scale.set(w,t,d)}
  hull(0,0,0,6.15,7,18.7,flat(0xffe6a3));
  for(let z of [-16,-12,-6,6,12,16]){
   const r=Math.sqrt(1-(z/18.7)**2);
   mesh(ship,new T.TorusGeometry(6.18*r,abs(z)===12?.31:.155,6,40),abs(z)===12?poppy:gilt,0,0,z).scale.y=7/6.15
  }
  for(let j=0;j<10;j++){
   const t=pi*j/5,X=6.19*cos(t),Y=7.04*sin(t);
   const wire=T.CatmullRomCurve3;
   const u=new wire(Array.from({length:15},(_,q)=>V(X*sin(q*pi/14),Y*sin(q*pi/14),18.74*cos(q*pi/14))));
   mesh(ship,new T.TubeGeometry(u,26,.068,4,false),0xb97833,0,0,0)
  }
  roundBox(ship,0,-9.13,.32,4.64,2.8,10.33,teal,.67);
  roundBox(ship,0,-10.31,.32,4.53,.74,9.69,gilt,.31);
  for(let s of [-1,1]){
   b(1.43*s,100.82,67+7.59*s,5.13,2.36,2.21,stained29);
   rod12(ship,[0,6.13,8*s],[0,28.26,8*s],.12,bronze);
   cyl(ship,0,27.68,8*s,1.32,.93,gilt,16);
   cyl(ship,0,6.13,8*s,.92,1.11,bronze,16);
   for(let v of [-1,1])rod12(ship,[s*2,-8.39,.32+3.48*v],[s*3.36,-4.95,6*v],.14,bronze);
   for(let z of [-3.05,-.84,1.37,3.58]){
    cyl(ship,s*2.32,-8.99,z,.77,.2,gilt,14).rotation.z=pi/2;
    cyl(ship,s*2.43,-8.99,z,.54,.18,flat(0xfff6c7),14).rotation.z=pi/2
   }
   for(let [z,k,d] of [[-15,teal,3.67],[-17.23,parchment,.83],[-18.51,poppy,1.75]]){
    roundBox(ship,s*4.17,0,z,8.22,.54,d,k,.2);
    roundBox(ship,0,s*4.54,z,.54,8.84,d,k,.2)
   }
   mesh(ship,unit27(12,8),flat(s>0?0xff584a:0x60ffb4),s*8.25,0,-17.15).scale.set(.42,.42,.42)
  }
  mesh(ship,unit27(14,10),gilt,0,0,18.45).scale.set(1.56,1.84,.91);
  // A toy can alight on the crown or tail. Follow the tapered hull in short
  // overlapping strips, without blocking the sightline across the atrium.
  for(let z=-17;z<=17;z+=2){
   let r=Math.sqrt(1-(z/18.7)**2);
   h.box(z*sin(.32),72,67+z*cos(.32),4.82*r,13.83*r,2.04);
   for(let s of [-1,1])h.box(z*sin(.32)+s*3.85*r,72,67+z*cos(.32)-s*1.27*r,3.53*r,10.11*r,2.17)
  }
  for(let x=-7;x<=7;x+=2)h.box(x*cos(.32)-17*sin(.32),72,67-17*cos(.32)-x*sin(.32),2,.53,5.44);
  h.box(-5.37,72,50.81,.62,17.92,5.68);
  for(let z of [-3,0,3])h.box(z*sin(.32),62.85,67+z*cos(.32),4.26,3.01,3.39);
  lights.push([0,64,67,31,31,.25,[1,.73,.45]]);
  yield
 }

 // Rear switchback. The stair crosses the breadth of the service wing.
 const xa=-28,xb=15,stairLen=43,runWidth=18.5,two=[-1,1];
 function beamX(u,y,z,v,t,w,r,col){
    const obj=b((u+v)/2,(y+t)/2,z,hypot(v-u,t-y),r,w,col);
    obj.rotation.z=atan2(t-y,v-u)
 }
 for(let side of two){
   const rising=side===1,x=rising?xa:xb,X=rising?xb:xa,z=rising?-73:-94,y=rising?0:26;
   const f=h.stair(x,y,z,side,0,runWidth,stairLen,26,9,11,.117);
   // Continuous indigo runner, brass sidelines. Treads meet the vertical
   // riser face flush. Each landing rail ends at a turned newel.
   const inclined=(dz,v,r,w,col)=>beamX(x,y+v,z+dz,X,y+26+v,w,r,col);
   inclined(0,-2.54,.75,runWidth,stained29);
   inclined(0,.108,.17,11,heroColor);
   for(let d of two){
     const Z=z+d*9.25;
     inclined(5*d,.241,.058,.31,brass);
     inclined(9.25*d,-1,3.49,1.41,stained29);
     inclined(9.25*d,1.21,.4,1.44,brass);
     inclined(9.25*d,11.63+lift30,1.24,1.24,navy);
     inclined(9.25*d,10.63+lift30,.47,1.16,brass);
     post(x,y,Z);post(X,y+26,Z)
   }
   for(let i=0;i<9;i++){
      const u=x+side*(i+.5)*stairLen/9,Y=y+i*26/9,W=stairLen/9,H=26/9;
      b(u,Y-.23,z,W-.03,.46,runWidth,honey);
      b(u+side*(W/2-.17),Y+(H-.46)/2,z,.31,H-.46,runWidth-.39,cream);
      b(u-side*(W/2-.19),Y-.31,z,.33,.47,runWidth-.2,oak);
      const tread=h.box(u,Y-.98,z,W,1.96,runWidth);
      tread.flight10=f;
      for(const d of two){
       const Z=z+d*9.25;
       h.box(u,Y+8.74,Z,W+.03,21.48,1.36);
       for(const q of two){
         b(u+q*side*W*.25,Y+8.41+H*(.5+q*.25),Z,.67,14.77,.67,stained29);
         b(u+q*side*W*.25,Y+9.13+H*(.5+q*.25),Z,.79,.77,.79,brass)
       }
      }
   }
 }
 b(25,24.9,-83.5,20,2.2,39.5,oak,true);
 sheet(25,26.084,-83.5,16,32,0,13,true);
 for(const z of [-103.25,-63.75]){
   rail(15,z,35,z,26);post(35,26,z);
   b(33,12.51,z+(z<-80?1:-1),2.29,25.02,2.15,stained29,true);
   b(33,2.16,z+(z<-80?1:-1),2.68,4.31,2.6,navy);
   b(33,4.58,z+(z<-80?1:-1),2.91,.53,2.82,brass)
 }
 rail(35,-103.25,35,-63.75,26);
 // Guard the entire upstairs opening, except for the exact upper tread width.
 for(const [u,z,x,t] of [[-28,-103.25,35,-103.25],[35,-103.25,35,-63.75],[35,-63.75,-28,-63.75],[-28,-63.75,-28,-84.75]]){
    rail(u,z,x,t);post(u,52,z);
    const w=abs(x-u)||1.36,d=abs(z-t)||1.36;
    b((u+x)/2,50.84,(z+t)/2,w,2.62,d,navy);
    b((u+x)/2,49.4,(z+t)/2,w+.21,.37,d+.21,brass)
 }
 h.shade(2,.04,-84,86,48,.47);
 yield;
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
 // Pendant pairs above the runners. Soft additive pools are grouped into a
 // single draw for the entire residence. No point-light loops on mobile.
 for(let upper=0;upper<2;upper++){
  let y=upper*52;
  for(let [x,z] of [[0,73],[83,0],[-83,0],[0,36]]){
   if((sky34||v36)&&x===0)continue;
   if(bell&&(z===73||z===36||!upper&&x>0))continue;
   if(!air&&!upper&&z===36)continue;
   if(bell){
    cylY(x,y+49.74,z,1.62,.62,bronze,16);
    cylY(x,y+49.26,z,1.44,.43,brass,16,.73);
    cylY(x,y+46,z,.17,6.77,dark,8);
    cylY(x,y+42.74,z,.87,.81,bronze,12);
    cylY(x,y+41.58,z,1.22,1.74,heroColor,16,3.38);
    cylY(x,y+40.64,z,3.39,.29,brass,16);
    mesh(g,unit27(16,9),glass,x,y+40.51,z).scale.set(3.11,1.35,3.11);
    lights.push([x,y+40,z,15,13,.21,[1,.66,.28]]);continue
   }
   cylY(x,y+46,z,.144,8,dark,6);
   cylY(x,y+41.3,z,1.92,2.73,heroColor,12,4.51);
   cylY(x,y+39.97,z,4.44,.47,brass,12);
   orb(x,y+39.73,z,3.98,1.44,4.01,glass);
   lights.push([x,y+39,z,17,14,.21,[1,.66,.28]])
  }
 }
 yield;
 arrival27(h);yield;
 // The plumbing occupies the solid centre of the house. The cockpit details
 // here are ordinary objects Finch could have salvaged from his old route.
 {
 const porcelain=0xf8f5de,sea=0x267d83,mint=0x94d5c6,chrome=0xcadad7,
   soft=(...a)=>roundBox(g,...a),
   front=(x,y,z,r,t,k)=>{cylY(x,y,z,r,t,k,24).rotation.x=pi/2},
   side=(x,y,z,r,t,k)=>{cylY(x,y,z,r,t,k,24).rotation.z=-pi/2};
 // Porcelain and green sea-glass floor. A shower with a shallow kerb and
 // gathered canvas curtain leaves a safe route through the middle.
 b(-10,.057,-36.5,27.88,.091,44.91,sea);
 for(let i=0;i<6;i++)for(let j=0;j<10;j++)
   b(-21.6+4.64*i,.132,-56.7+j*4.49,4.52,.071,4.37,(i+j)%2?mint:porcelain);
 b(-10,.53,-50.46,26.76,.77,15.53,white,true);
 b(-10,.93,-42.57,26.86,1.66,.85,porcelain,true);
 for(let n=0;n<7;n++)b(-10,4.8+n*4.9,-58.2,26.77,4.73,.37,n===4?sea:mint);
 cylY(-4.1,.93,-49.2,1.14,.18,chrome,18);
 for(let q=-2;q<=2;q++)b(-4.1+q*.32,1.03,-49.2,.16,.04,1.21,navy);
 side(-10,36.55,-42.7,.24,27.22,brass);
 for(let q=0;q<9;q++){
   let x=-22.38+q*1.16;
   b(x,18.75,-42.75+.3*(q%2),1.28,33.76,.48,q%2?0x428c95:sea,true);
   b(x,3.23,-42.43+.3*(q%2),1.24,.87,.16,cream);
   cylY(x,35.99,-42.71,.15,1.85,brass)
 }
 cylY(-6.71,24.16,-57.1,.26,20.14,brass);
 front(-6.71,34.21,-54.69,.28,5.19,brass);
 cylY(-6.71,33.74,-52.23,.64,.96,brass,20,2.22);
 cylY(-6.71,33.19,-52.23,2.23,.21,chrome,20);
 for(let s of [-1,1]){
   let x=-6.71+s*1.82;
   front(x,14.25,-57.21,1.02,1.55,brass);front(x,14.25,-56.33,.56,.35,s<0?accent:heroColor)
 }
 side(-6.71,14.25,-57.1,.39,3.42,brass);
 // Wall basin and oval medicine glass. Flush tank sits behind the seat.
 b(-19.24,6.87,-22.27,8.31,13.27,11.48,sea,true);
 for(let s of [-1,1]){
   b(-15.03,6.99,-22.27+2.68*s,.39,11.04,5.13,mint);
   side(-14.57,10.15,-22.27+s,.45,.64,brass)
 }
 b(-18.98,13.88,-22.27,9.33,1.04,12.39,white,true);
 orb(-18.64,14.41,-22.27,3.07,.1,4.16,chrome);
 orb(-18.64,14.48,-22.27,2.69,.067,3.73,0x74b8c1);
 cylY(-22.19,15.85,-22.27,.26,3.12,brass);side(-21.11,17.31,-22.27,.26,2.55,brass);
 orb(-23.14,25.33,-22.27,.62,6.53,5.21,brass);orb(-22.89,25.33,-22.27,.51,6.08,4.75,0x9cdaea);
 orb(-22.5,27.41,-23.61,.14,2.08,.44,white).rotation.x=.5;
 soft(-21.1,7.75,-35.22,4.18,12.17,7.55,porcelain,.73);b(-21.1,14,-35.22,4.53,.52,7.93,white);
 cylY(-21.1,14.37,-35.22,.67,.23,brass);
 orb(-17.73,4.84,-35.22,5.4,2.74,3.63,porcelain);
 cylY(-18.45,2.41,-35.22,2.48,4.51,porcelain,18,2.93);
 orb(-17.07,7.58,-35.22,4.41,.53,3.59,white);h.box(-17.86,4.1,-35.22,9.81,8.2,7.16);
 h.box(-21.1,7.13,-35.22,4.41,14.26,7.73);
 front(-22.21,10.43,-28.96,1.06,1.87,white);
 b(-21.1,9.19,-28.96,.15,2.84,1.67,porcelain);
 yield;
 // Two stacked machines in a linen cupboard. Slivers of airmail blue and
 // red hiding behind the safety glass give the laundry its own little story.
 for(let y of [0,14.62]){
   let x=15,cy=y+6.26;
   soft(x,y+7.33,-51.7,12.03,14.48,12.61,porcelain,.53);h.box(x,y+7.33,-51.7,12.03,14.48,12.61);
   b(x,y+12.49,-45.28,11.74,2.86,.38,sea);
   front(15,y+12.48,-44.88,.98,.56,chrome);front(15,y+12.48,-44.56,.73,.15,cream);
   for(let i=0;i<3;i++)front(17+i*.88,y+12.47,-45,.22,.31,i===1?light:mint);
   b(11.93,y+12.41,-45.04,3.25,1.06,.19,chrome);
   front(x,cy,-45.17,4.52,.63,chrome);front(x,cy,-44.86,4.12,.55,navy);front(x,cy,-44.55,3.53,.42,0x3c6e82);
   for(let i=0;i<4;i++)orb(x+1.09*i-1.66,cy-1.52+.71*(i%2),-44.32,1.39,.83,.15,[white,y?sea:accent,heroColor,mint][i]).rotation.z=i%2?.48:-.3;
   orb(13.44,cy+1.58,-44.28,.41,1.08,.13,chrome).rotation.z=-.65
 }
 for(let y of [13,22.21,31.39]){
   b(21.86,y,-27,3.16,.71,18.11,stained29,true);
   for(let n of [-1,1])for(let k=0;k<3;k++)soft(21.88,y+1.12+1.43*k,-27+n*4.53,2.89,1.44,7.31,[mint,white,sea][(k+(n<0?1:0))%3],.54)
 }
 h.action(15,1.62,-43.42,'Check the wash',()=>h.say('Lost property','One bright red sock. Rolled up inside it, a tiny paper aeroplane with a blue stripe. Someone has washed a whole flight plan.'),4.9);
 yield;
 // A private cabin aft. The brass-edged daybed faces a sliding pocket door.

 h.shade(7,52.04,-39,34,46,.55);
 b(7,59.7,-57.18,28.91,15.38,2.23,stained29,true);
 b(7,66.89,-57.18,29.41,.63,2.47,brass);
 b(7,56.35,-38.57,27.49,4.21,35.03,oak,true);
 for(let i of [-1,1])for(let j of [-1,1])b(7+12.5*i,53.31,-38.6+16.3*j,1.53,2.62,1.53,navy,true);
 soft(7,59.37,-38.49,27.31,3.03,34.82,bone,.98);h.box(7,59.37,-38.49,27.31,3.03,34.82);
 soft(7,61.19,-34.73,27.76,2.51,27.72,0x305681,.95);h.box(7,61.19,-34.73,27.76,2.51,27.72);
 for(let i of [-1,1])soft(7+i*6.71,62.11,-52.51,12.45,2.88,6.43,white,1.21).rotation.x=.11;
 for(let z of [-47.32,-25.42])soft(7,62.54,z,27.64,.65,1.94,z<-36?cream:accent,.21);
 for(let z of [-28,-22.98])b(7,62.55,z,27.24,.33,.43,brass);
 // Locker with a brass reading light.
 b(-14,56.31,-52.76,9.73,8.61,8.44,navy,true);b(-14,60.93,-52.76,10.16,.67,8.93,honey,true);
 for(let i=0;i<2;i++){b(-14,54.64+3.64*i,-48.37,9.14,3.41,.49,stained29);front(-14,54.69+3.64*i,-47.98,.42,.53,brass)}
 cylY(-15,61.69,-53.5,2.21,.81,brass,18);cylY(-15,65.12,-53.5,.31,6.77,brass,16);
 cylY(-15,69.1,-53.5,2.06,4.02,glass,22,3.66);cylY(-15,67.05,-53.5,3.67,.24,brass,22);
 for(let i=0;i<3;i++){b(-10.99,61.51+i*.44,-51.93,3.22,.41,4.41,[sea,accent,heroColor][i]);b(-10.99,61.51+i*.44,-49.71,2.93,.28,.12,cream)}
 h.action(-11,62.31,-50,'Read the logbook',()=>h.say('W. Finch · Last landing','“Jules can take the long route now. I keep her first map next to the bed. She drew the lighthouse twice so I could find it from either side.”'),4.7);
 // Porthole painting in the headboard recess.
 for(let [z,r,k] of [[-58.32,7.36,navy],[-58.02,7.06,brass],[-57.78,6.46,0x8bd1df]])front(7,78.52,z,r,.35,k);
 front(9.37,80.16,-57.53,1.73,.31,light);
 for(let j=0;j<4;j++)front(3.7+j*2.15,76.66+sin(j*1.8),-57.39+j*.09,1.85,.29,j%2?white:cream);
 }
 yield;
 // One small baked overlay per floor for contact shadows along the
 // panelling and warm, mullion-divided patches cast by the windows.
 for(let y of [0,52]){
  const map=tex(768,640,(ctx,w,H)=>{
   ctx.translate(w/2,H/2);ctx.scale(w/300,H/250);
   const edgeShadow=(x,z,length,angle)=>{
    ctx.save();ctx.translate(x,z);ctx.rotate(angle);
    let grad=ctx.createLinearGradient(0,-8,0,8);
    [0,.09,.35,.6,.35,.09,0].forEach((v,i)=>grad.addColorStop([0,.29,.42,.5,.58,.71,1][i],'rgba(54,22,28,'+v+')'));
    ctx.fillStyle=grad;ctx.fillRect(-length*.5,-8,length,16);ctx.restore()
   };
   for(let s of [-1,1]){
    edgeShadow(0,124*s,300,0);edgeShadow(149*s,0,250,pi/2);

   }
   for(const [u,v,l,a] of outlines37[y?1:0])edgeShadow(u,v,l,a);
   for(let [x,base,z,a,width] of sunspots){
    if(base!==y)continue;
    ctx.save();ctx.translate(x,z);ctx.rotate(-a);ctx.transform(1,0,-.34,1,0,0);
    let grad=ctx.createLinearGradient(0,6,0,44);
    grad.addColorStop(0,'rgba(255,246,177,.12)');grad.addColorStop(.5,'rgba(255,247,187,.34)');grad.addColorStop(1,'rgba(255,239,171,.06)');
    ctx.fillStyle=grad;
    for(let side of [-1,1])for(let v of [11,24])ctx.fillRect(side>0?.61:-width/2,v,width/2-.64,11.78);
    ctx.restore()
   }
   if(y){ctx.clearRect(-28.14,-103.39,63.28,39.78);ctx.clearRect(-half-.1,32.9,2*half+.2,68.2)}
  });
  const patch=mesh(g,new T.PlaneGeometry(300,250),new T.MeshBasicMaterial({transparent:true,depthWrite:false,map}),0,y+.032,0);
  patch.rotation.x=-pi/2;print46(patch.material);
  yield
 }
 // LIGHTS26
 dayRoom25(live,windows,lights);
}

// Neighbours who can hear the approaching boots stay in their last pose.
function still41(h,o){
 const b=h.captain41;
 return b?.enabled&&abs(b.p.y-o.position.y)<23&&
   (b.p.x-o.position.x)**2+(b.p.z-o.position.z)**2<55*55
}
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
  function rug(x,z,w,d,k=i%2){b(x,.045,z,w+.31,.077,d+.31,N);print(k,x,.122,z,w,d,1)}
  function art(x,y,z,k,w=18,a=21,flip=false){
   const studs=flip?{3:[[3,108,47]],4:[[8,34,43.7],[76,107,38.7]],5:[[6,36,39.7],[73,104,39.7]],6:[[3,108,47]],7:[[6,77,41.7]]}[i]:i===6?[[3,108,47]]:[[3,32,47],[78,108,47]];
   if(!studs||!studs.some(([l,r,t])=>x-w*.5-.65>=l&&x+w*.5+.65<=r&&y+a*.5+.65<=t))return;
   z=flip?1.28:110.72;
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
   b(x,.575,z,w+.15,1.25,d+.18,D);b(x,a-.66,z,w+.78,1.33,d+.61,C,false,.23);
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
  function book(x,y,z,k,w=scale30.cm(15),d=scale30.cm(23)){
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
  function mail(x,y,z,k=4){
   const w=scale30.cm(23),d=scale30.cm(11);
   b(x,y+.069,z,w,.14,d,C);print(k,x,y+.16,z,w,d,1)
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
 // The house's postcards, coast charts, kitchen prints and radio dial
 // share a single atlas. Keep the scale of the physical souvenirs human.
 const coast34=new T.MeshLambertMaterial({map:tex(1024,1024,(ctx)=>{
  const f=seed8(34117),ink='#203149',blue='#275876',mist='#a5cecc',rose='#ca433d',tan='#ffe9b9',amber='#ffb854';
  const rect=(x,y,w,a,k)=>{ctx.fillStyle=k;ctx.fillRect(x,y,w,a)};
  const dot=(x,y,r,k)=>{ctx.fillStyle=k;ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill()};
  const path=(p,k,r=0)=>{ctx.beginPath();for(let i=0;i<p.length;i+=2)ctx[i?'lineTo':'moveTo'](p[i],p[i+1]);if(r){ctx.strokeStyle=k;ctx.lineWidth=r;ctx.stroke()}else{ctx.fillStyle=k;ctx.fill()}};
  const word=(s,x,y,n,k)=>{ctx.fillStyle=k;ctx.textAlign='center';ctx.font=n+'px Lilita,sans-serif';ctx.fillText(s,x,y)};
  function tower(x,y,s){
   ctx.save();ctx.translate(x,y);ctx.scale(s,s);
   path([-16,0,-9,-84,9,-84,16,0],tan);path([-14,-20,-12,-37,12,-37,14,-20],rose);path([-11,-54,-10,-69,10,-69,11,-54],rose);
   rect(-4,-15,8,15,ink);rect(-14,-85,28,5,ink);rect(-9,-101,18,16,ink);rect(-6,-99,12,13,'#fff19c');
   path([-14,-101,0,-115,14,-101],rose);rect(-1,-122,2,10,ink);ctx.restore()
  }
  for(let i=0;i<8;i++){
   ctx.save();ctx.translate((i%2)*512,(i>>1)*256);ctx.beginPath();ctx.rect(0,0,512,256);ctx.clip();
   rect(0,0,512,256,tan);
   if(i<2){
    const g=ctx.createLinearGradient(0,0,0,172);g.addColorStop(0,i?'#318da8':'#1f3054');g.addColorStop(.69,i?'#ffc290':'#94658a');g.addColorStop(1,i?'#ffe299':'#ff986b');rect(0,0,512,182,g);
    dot(124,97,38,'#ffedbf');if(!i){dot(139,88,33,'#664e79');for(let k=0;k<28;k++)dot(f()*512,f()*91,.86+f(),tan)}
    for(let j=0;j<9;j++)rect(f()*512,125+f()*42,40+f()*130,2+f()*6,'#ffeacc40');
    path([0,172,0,145,33,149,100,170,167,161,201,172,274,153,342,174],blue);rect(0,173,512,86,blue);
    for(let j=0;j<70;j++)rect(f()*512,176+f()*78,6+f()*51,1+f()*3,'#bde4ea6b');
    for(let j=0;j<17;j++)rect(123-f()*46,177+j*4.6,22+f()*29,2.35,amber);
    path([396,73,0,25,0,72,396,78],'#fff6c96b');
    path([241,218,288,188,358,176,389,146,459,141,512,113,512,259,234,259],ink);
    path([206,262,256,215,306,223,348,194,369,215,427,178,512,168,512,262],'#437082');
    rect(420,132,31,19,tan);path([414,132,431,118,456,132],rose);rect(427,136,7,9,amber);
    tower(394,149,.81);
    for(let j=0;j<4;j++){let u=243+j*25,v=91+11*sin(j*2);path([u-10,v-4,u,v,u+10,v-5],ink,2.7)}
    if(i){rect(0,216,512,42,ink);word('G U L L   R O C K',255,246,25,tan)}
   }else if(i===2){
    rect(0,0,512,256,'#7ab5b7');path([0,0,201,0,188,32,113,35,144,57,120,122,42,121,52,189,0,191],tan);
    path([208,256,217,210,244,178,298,192,325,177,324,156,380,144,397,164,435,107,512,89,512,256],tan);
    for(let j=0;j<16;j++){rect(j*36,0,1,256,'#27445c7a');rect(0,j*32,512,1,'#27445c7a')}
    ctx.setLineDash([7,4]);path([51,101,187,75,207,106,278,92,376,137,441,94],rose,4);ctx.setLineDash([]);
    for(const [x,y] of [[51,101],[207,106],[376,137],[441,94]]){dot(x,y,7,ink);dot(x,y,4,amber)}
    tower(441,97,.59);word('Gull Rock',444,135,17,ink);word('Finch',60,86,19,ink);
    rect(10,207,173,38,ink);word('POSTAL AIR • 04',96,232,19,tan);
   }else if(i===3){
    rect(0,0,512,256,ink);rect(13,14,486,227,'#13364c');
    for(let j=0;j<54;j++)rect(18+9*j,91,3,j%4===0?38:17,amber);
    for(let j=0;j<9;j++)word(String(61+12*j),44+53*j,72,22,tan);
    rect(16,136,480,4,amber);word('N O R T H S T A R',256,210,42,tan);
   }else if(i===4){
    rect(0,0,512,256,'#fdf1d4');rect(0,0,512,20,rose);rect(0,235,512,21,rose);
    for(let j=0;j<3;j++){let x=76+j*180,y=109+20*(j%2);dot(x,y,51,amber);dot(x+10,y+7,42,'#ec7632');path([x,y-43,x+34,y-77,x+60,y-68,x+36,y-49],blue)}
    rect(70,172,372,50,ink);word('FINCH • MARMALADE',256,208,32,tan)
   }else if(i===5){
    for(let j=0;j<18;j++){rect(j*32,0,15,256,'#d3333e63');rect(0,j*32,512,15,'#d3333e63')}
   }else if(i===6){
    for(let j=0;j<9;j++){rect(0,17+j*28,512,1,'#9e9295');rect(0,j*72,512,1,'#edd3a7')}
    path([20,205,84,194,123,207,196,198,278,212,337,182,386,202,527,201],blue,5);
    path([42,88,190,62,208,87,95,105,42,88,83,87,101,24,124,21,113,81,98,147,78,150,83,91],rose,7);
    tower(404,193,1.05);path([398,96,216,47,221,87,398,101],'#ffbb329e');
    word('Jules',286,241,24,blue);
   }else{
    rect(0,0,512,256,'#683c2b');for(let j=0;j<130;j++)rect(f()*502,f()*256,20+f()*100,1+f()*2,j%2?'#9c60428a':'#2a161c55');
    for(let j=0;j<5;j++)rect(0,j*64,512,2,'#291924')
   }
   for(let j=0;j<460;j++)rect(f()*511,f()*256,1.8,2.3,j%2?'#45222124':'#ffeebf1a');
   ctx.restore()
  }
 })});
 const litho34=({g,pt,sz,sx})=>(i,x,y,z,w,a,side=0)=>{
  const geo=new T.PlaneGeometry(w,a),uv=geo.attributes.uv;
  for(let j=0;j<4;j++)uv.setXY(j,((i%2)+.008+.984*uv.getX(j))/2,1-((i>>1)+.984-.968*uv.getY(j))/4);
  const m=mesh(g,geo,coast34,...pt(x,y,z));if(side===1)m.rotation.x=-pi/2;
  else m.rotation.y=side===2?-sx*pi/2:side===3?sx*pi/2:side===4?(sz===1?0:pi):(sz===1?pi:0);
  return m
 };
 yield;
 // Breakfast. Buttered toast, the jam maker's shelves, two extremely different
 // tea cups and the great red double oven with a climbable towel rail.
 {
  const {b,c,e,collide,line,print,rug,art,shade,act,task,pad,br,run,table,casebox,desk,cup,pot,lamp,mail,parcel,pack,sz,g,pt,sx}=room(0,'Morning kitchen');
  const press34=litho34({g,pt,sz,sx});
  rug(51,51,43,32,1);table(56,61,39,22,13.8);
  press34(5,56,13.884,61,10.6,21.3,1);
  // Pendant suspended from a copper ceiling rose. A frosted diffuser keeps
  // the light readable from floor level without a point light per room.
  c(56,49.51,61,2.18,1.48,N);c(56,41.78,61,.148,15.01,G);
  c(56,34.81,61,1.27,1.62,G);c(56,32.61,61,1.63,3.12,M,32,5.36);
  c(56,31,61,5.42,.37,G,32);c(56,30.78,61,5.28,.16,flat(0xffecc6),32);
  // Two place settings. Jules left the lighthouse sketch under a teacup.
  press34(6,46,13.89,66,6.17,3.25,1).rotation.z=.16;
  for(let x of [44]){
   const z=x===44?55:67;
   b(x+2.97,13.93,z,.25,.17,3.41,K,false,.07);b(x+2.97,13.99,z+.97,.27,.08,1.38,H);
   b(x-2.86,13.95,z,.21,.15,2.68,H);
   for(let j of [-1,0,1])b(x-2.86+j*.13,13.956,z-.99,.08,.14,1.01,H);
   e(x-.52,13.88,z+2.66,.13,.087,.08,O)
  }
  for(let s of both){
   const x=56+s*12,z=61+s*18;
   const seat=scale30.cm(45),at=61+s*6;
   table(x,z,8.46,8.58,seat,J);
   for(let j of both)b(x+3*j,seat+3.67,z+s*3.78,.55,8,.62,J,true);
   b(x,seat+6.47,z+s*3.78,8.46,3.23,1.05,J,true,.34);
   b(x,seat+6.47,z+s*3.78-s*.55,7.3,.35,.16,C);
   if(s===1)continue;
   c(x,14,at,2.21,.25,W,24);c(x,14.16,at,1.92,.12,M,24);
   b(x,14.43,at,2.04,.42,2.09,B,false,.16);b(x,14.58,at,1.77,.26,1.82,0xffd584,false,.11);
   b(x+.19,14.79,at,.82,.19,.61,G,false,.058).rotation.y=.42;
   cup(x+s*3.91,13.85,at,s<0?R:M)
  }
  c(56,14.46,62,2.62,1.23,C,20,1.66);c(56,15,62,2.38,.19,D,20);
  for(let j=0;j<5;j++)e(56+1.32*sin(j*tau/5),15.52,62+1.32*cos(j*tau/5),.686,.69,.7,[R,G,0x89c14c][j%3]);
  e(56,16.22,62,.72,.69,.68,R);
  desk(56,98,62,14,15.7);pot(81,15.7,100,1.95);
  // Rolled porcelain lip, metal drain and a swan-neck tap.
  b(51,15.744,98,12.72,.072,8.16,0x8ab2b4);
  for(let side of both){
   b(51+side*6.49,16.08,98,.83,.76,9.02,W,false,.18);
   b(51,16.08,98+side*4.13,12.6,.76,.83,W,false,.18);
   b(51+side*5.987,15.92,98,.18,.48,7.6,A);
   b(51,15.92,98+side*3.68,12.02,.48,.18,A)
  }
  c(51,15.797,99,.76,.044,K,18);c(51,15.83,99,.57,.034,H,18);
  for(let j=0;j<5;j++)c(51+.37*sin(j*tau/5),15.86,99+.37*cos(j*tau/5),.09,.03,N,6);
  line(52,15.74,103,52,19.64,103,.29,G);
  for(let j=0;j<10;j++){
   let a=j*pi/10,u=a+pi/10;
   line(52,19.64+sin(a)*1.69,101.31+cos(a)*1.69,52,19.64+sin(u)*1.69,101.31+cos(u)*1.69,.29,G)
  }
  c(52,19.34,99.62,.356,.65,C);c(52,19.1,99.62,.38,.17,G);
  for(let s of both){c(52+2.67*s,16.31,103,.57,1.19,G);c(52+2.67*s,17,103,.66,.29,s<0?R:M)}
  for(let j=0;j<4;j++)c(64,15.9+j*.322,98,2.21,.346,j%2?C:W,22);
  for(let j=0;j<3;j++){c(31+4*j,17.8,101,1.68,4.2,[R,G,N][j]);c(31+4*j,19.98,101,1.79,.61,C)}
  // Enamel fridge and magnets with a postcard from the coast.
  // Slim enamel fridge, split seals and the postcard from Maisie.
  b(15.5,15.47,101.75,14.46,30.94,13.64,R,true,1.1);
  for(let [y,k] of [[10.25,18.65],[25.18,10.48]]){
   b(15.5,y,94.91,14.35,k,1.32,P,false,.57);
   b(20.39,y,93.83,.59,k*.52,.84,C,false,.26);
   for(let side of both)b(20.39,y+side*k*.225,94.09,.68,.41,.82,G)
  }
  b(15.5,.57,94.86,12,.95,.6,N);for(let j=-5;j<6;j++)b(15.5+j,.57,94.51,.34,.81,.28,B);
  press34(1,14.6,14.33,94.18,5.9,3.68).rotation.z=.12;
  press34(6,13.8,24.82,94.17,8.32,4.75).rotation.z=-.084;
  for(let [x,y,k] of [[10.3,26.3,J],[16.4,26.8,G],[14.47,15.79,R],[10.84,8.87,N]])e(x,y,94.02,.536,.536,.29,k);
  shade(15.5,101,23,20);
  b(56,7.84,106.4,62,15.68,2.8,J,true);
  b(56,15,106.4,62.7,1.39,2.9,C,true,.18);
  b(96,8.08,106.9,18,16.16,3.78,C,true);

  // Baking corner
  b(96,8.1,96,18,16.2,18,C,true,.49);
  print(13,96,13.73,86.91,15.52,3.04);
  b(96,6.15,86.78,15.67,9.37,.64,K);b(96,10.04,86.16,15,.58,1.22,N);
  for(let s of both)for(let t of both){
   c(96+s*4.1,16.25,96+t*4.02,2.51,.24,K,18);c(96+s*4.1,16.39,96+t*4.02,2.08,.072,D,18)
  }
  c(91.9,17.67,91.98,2.13,2.61,R,24);c(91.9,19.04,91.98,2.26,.26,G,24);c(91.9,19.49,91.98,.59,.69,N);
  for(let s of both)b(91.9+s*2.49,18.28,91.98,1.15,.46,.68,K,false,.164);
  for(let side of both)line(96+side*5,10,86,96+side*5,10,85.46,.18,G);
  line(91,10,85.46,101,10,85.46,.24,G);
  b(94,7.38,85.21,5.34,5.68,.33,W,false,.11);press34(5,94,7.43,85.02,5.14,5.42);
  // Duct and panel hood follow the stove footprint. The corner upper cabinet
  // ends short of the casing at x=73.
  b(95,42.53,106,8,15.6,6.5,A,true);
  b(95,34.66,102,21.1,4.3,14.5,J,true,.42);b(95,32.44,102,21.36,.53,14.73,G);
  b(95,32.12,102,19,.22,13,C);b(95,31.93,99,13,.21,.63,flat(0xffefc3));
  for(let j=0;j<2;j++){
   let x=26.69+j*5.9;
   b(x,33,104.46,5.94,14,8,J,true);b(x,33,100.27,5.51,13.17,.5,0x47856e);
   b(x+(j?-2.07:2.07),31.5,99.81,.23,2.39,.68,G)
  }
  b(29.63,40,104.46,12.67,.49,8.86,C);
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
 press34(4,91,27,1.99,16.27,8.53,4);b(91,27,1.41,17.36,9.62,.95,B);
  for(let j=0;j<5;j++){let z=10+6*j;press34(4,101.115,11.63,z,1.14,.77,2)}
  for(let j=0;j<3;j++)parcel(16,14+j*7.1,[O,J,C][j]);
  br(16,4.22,14,'gift',R);br(16,4.22,21.1,'can',G);br(16,4.22,28.2,'can',J);
  br(65,13.89,54,'gift',G);br(85,0,63,'block',J);br(86,0,66,'can',R);br(89,0,62,'can',G);
  pad(30,62,34);pad(75,84,35);
  // A step stool, then the blue chair. An alternative to the pad.
  b(58.23,3.24,79,9.58,1.16,6.72,J,true,.285);
  for(let s of both)for(let v of both)b(58.23+3.39*s,1.35,79+2.48*v,.83,2.7,.83,B,true);
  b(58.23,3.84,79,7.08,.134,5.33,M);shade(58.23,79,15.3,10.2);

  // Bell-shaped tea infuser with separate movable lid.
  const tcR=scale30.cm(7.5),tcH=scale30.cm(19);
  c(70,15.74+tcH*.5,96,tcR,tcH,R,24);
  for(let u of [15.85,17.79,18.69])c(70,u,96,tcR+.043,.13,G,22);
  c(70,15.74+tcH,96,tcR*.91,.03,D);
  c(70,17.12,96,tcR+.036,1.26,C);e(70,17.14,94.62,.49,.38,.177,G);
  line(70,18.88,95.19,71.86,17.4,95.73,.037,C);
  b(71.86,17,95.73,.76,.91,.103,J,false,.04);
  collide(70,15.74+tcH*.5,96,2.29,tcH,2.29);
  let q=new T.Group();
  cyl(q,0,0,0,tcR+.12,.39,N,24);cyl(q,0,.39,0,.28,.47,G,14);
  const lid=pack(q,70,19.19,96);
  run((dt,t)=>{
   const a=won('tea')?1.96:.04*max(0,sin(t*3));
   lid.rotation.x=-a;lid.position.y=19.19+1.23*sin(a);lid.position.z=-(13+97.27-1.27*cos(a))
  });
  act(70,17,93,'Open the tea caddy',()=>{
   tag('tea');h.say('A very small order','A tin of lemon tea. The tag reads “For Quill, night librarian. Please deliver to the big atlas upstairs.”')
  },4.9,()=>!won('tea'));
  h.breakfast34();
  // Biscuit tunnel between the box stacks.
  b(14,3.1,69,4.21,6.2,1.76,G,true,.091);b(14,3.1,68.1,3.98,5.94,.12,C);print(14,14,3.1,68.02,3.61,5.37);
  b(12.1,1.24,36,6.1,2.48,8.65,C,true,.3);b(12.1,2.57,36,6.5,.44,9,R,true);
  for(let j=0;j<3;j++){c(23+j*3.6, .32,34-j,1.63,.62,O,9);for(let k=0;k<3;k++)c(23+3.6*j+.77*sin(k*2.18),.66,34-j+.83*cos(k*2.18),.25,.15,D,6)}
  // Keep the inner doorway clear: the cereal tin sits off its centreline.
 }
 yield;
 // Potted citrus trees, trestles of living orchids, a brass rain chain and flower mill.
 {
  const {b,c,e,collide,line,print,rug,art,shade,act,task,pad,br,run,table,desk,pot,pack,g,pt,sz,sx}=room(1,'Winter garden');
  const press34=litho34({g,pt,sz,sx});
  // Quarter-circle braces riveted into the steel roof ties.
  function leaf34(x,y,z,w,a,d,k){
   const m=mesh(g,petal,k,...pt(x,y,z));
   m.scale.set(w,a,d);return m
  }
  const iron=0x25625d;
  for(let s of both){
   const x=s<0?2.68:106.3;
   b(x,46.81,55,1.44,3.14,106.94,iron);
   for(let z of [7.6,33.61,78.83,104.95]){
    b(x,24.31,z,1.62,48.62,1.61,iron,true,.22);
    b(x,2.92,z,2.17,5.84,2.17,J,true,.22);
    for(let y of [5.84,32.48,44.62])b(x,y,z,2.52,.62,2.52,G);
    for(let j=0;j<8;j++){
     const a=j*pi/16,u=a+pi/16;
     line(x-s*13.66*(1-cos(a)),33+13.47*sin(a),z,x-s*13.66*(1-cos(u)),33+13.47*sin(u),z,.419,iron)
    }
    if(s<0){
     b(54.5,46.36,z,104,1.84,1.63,iron);
     b(54.5,45.25,z,104,.44,1.83,J)
    }
   }
  }
  for(let j=0;j<6;j++)b(12+j*17,48.18,55,1.25,1.65,108.1,iron);
  for(let [x,z] of [[30,33.61],[52,33.61],[74,33.61],[28,78.83],[74,78.83]]){
   const H=32.58+2.45*sin(x);
   for(let s of both)line(x,45.29,z,x+s*2.77,H+1.47,z,.087,G);
   c(x,H,z,2.91,3.25,O,20,1.99);
   for(let j=0;j<4;j++)c(x,H-1.1+j*.76,z,2.19+.22*j,.21,j%2?B:C,20);
   c(x,H+1.62,z,3.01,.41,B,20);
   for(let j=0;j<8;j++){
    let a=j*2.4,p=x+sin(a)*2.51,u=z+cos(a)*2.51;
    leaf34(p,H+1.91,u,.93,1.86,.66,j%2?0x6ca253:0x39816a).rotation.z=1.12*sin(a);
    if(j%2!==0)continue;
    for(let k=0;k<4;k++)leaf34(p+sin(a)*(1.13+.28*sin(k)),H+1.45-k*.88,u+cos(a)*1.19,.58,.86,.52,k%2?0x378066:0x82ae45).rotation.z=.61*sin(j+k)
   }
  }
  yield;
  function orange(x,z,k){
   c(x,4,z,7,8,0xc9653b,16,5.28);c(x,7.7,z,7.32,1.28,P,16);c(x,8.42,z,6.63,.29,D,16);
   shade(x,z,29,28);collide(x,4.26,z,11.83,8.53,11.83);
   c(x,16,z,.91,18,B,10,1.67);collide(x,16.2,z,2.23,17,2.23);
   for(let j=0;j<7;j++){
    let a=j*2.454+k,r=5.64+2*cos(j),u=x+sin(a)*r,v=z+cos(a)*r,y=20+j*2;
    line(x,14+j*1.6,z,u,y,v,.6,B);
    e(u,y,v,5.56,5.18,5.06,[J,0x499254,0x92b944][j%3]);
    // Real oranges and paired glossy leaves.
    for(let m of [-1,1]){
     const f=a+m*.51,px=u+sin(f)*5.01,pz=v+cos(f)*4.72;
     leaf34(px,y-1.72,pz,.716,.736,.719,m<0?0xf29328:0xffbf2a);
     leaf34(px+.35*m,y-.95,pz,.64,.22,.31,0x4c823a).rotation.z=m*.63
    }
    if(j%2===0)collide(u,y,v,7,7,7)
   }
  }
  orange(90,90,0);orange(18,87,1.4);
  rug(54,40,24,36,0);desk(51,96,43,12,13,J);b(51,6.5,104.8,43,13,5.6,J,true);b(51,12.37,104.8,43.7,1.34,5.9,C,true);
  for(let j=0;j<3;j++){
   const x=36+j*14;
   pot(x,13,96);
   for(let n=0;n<3;n++){
    const u=x+n*1.61-1.61,y=24+sin(n*3.85+j)*1.4,v=94+n*1.29;
    line(x,17.29,96,u,y,v,.119,J);
    for(let k=0;k<5;k++){
     let a=tau*k/5;
     leaf34(u+.62*sin(a),y+.63*cos(a),v,.47,.72,.27,[W,P,G][j]).rotation.z=-a
    }
    leaf34(u,y,v-.27,.51,.39,.32,G)
   }
  }
  // A little glass propagation case, with a thumb latch and hinged roof.
  const caseGlass=new T.MeshLambertMaterial({color:0x9ddac7,transparent:true,opacity:.18,depthWrite:false});
  b(15,2.12,17.76,20,4.24,13,iron,true,.233);
  b(15,4.34,17.76,20.5,.43,13.5,G);b(15,4.64,17.76,19.46,.21,12.73,D);
  shade(15,17.76,27.8,19.66);
  for(let s of both){
   b(15,10.68,17.76+s*6.17,19.62,11.8,.161,caseGlass);
   b(15,16.61,17.76+s*6.17,20.37,.51,.54,iron);
   b(15+s*9.8,10.67,17.76,.15,11.64,12.51,caseGlass);
   for(let x of [5.2,15,24.8]){
    b(x,10.61,17.76+s*6.17,.48,12.25,.48,iron);
    line(x,16.63,17.76+s*6.17,x,21.24,17.76,.27,iron)
   }
  }
  line(4.89,21.17,17.76,25.11,21.17,17.76,.38,G);
  b(15,14.57,24.25,1.61,2.42,.31,G);e(15,14.3,24.52,.39,.38,.51,B);
  collide(15,10.34,17.76,20.2,12.34,12.92);
  for(let j=0;j<3;j++){
   const u=9+j*6,v=16+j*1.73;pot(u,4.78,v,2.2);
   b(u,10,v+1.6,3.46,1.27,.28,C);b(u,8.2,v+1.6,.24,3.7,.23,B);
   for(let k=0;k<=j;k++)b(u-1+.98*k,10,v+1.793,.59,.39,.16,[R,G,J][j])

  }
  // A hanging chair. Pinstriped ivory and emerald awning.
  const x=91,z=34;
  for(let s of both){
   line(x+s*11,0,z-7,x+s*11,28,z,.65,B);line(x+s*11,0,z+7,x+s*11,28,z,.65,B);
   line(x+s*10.2,9,z,x+s*10.2,28,z,.21,G);collide(x+s*11,12,z,1.59,24,4.3);
  }
  line(x-12,28,z,x+12,28,z,.82,B);
  for(let j=-4;j<=4;j++)b(x+j*3.32,28.7,z,3.34,.86,19.7,j%2?J:C).rotation.x=.14;
  for(let k=-4;k<=4;k++){
   const u=x+k*3.32;
   b(u,26.71,z+9.61,3.31,1.1,.31,k%2?J:C);
   e(u,26.31,z+9.6,1.66,.81,.192,k%2?J:C)
  }
  b(x,7.31,z,21,2.22,11,C,true,.9);b(x,12,z+4.7,21,9.91,1.77,J,true,.77);
  b(x-6,10,z+2,6,4.68,2.74,G,true,.89).rotation.z=.18;
  shade(x,z,32,21);
  // The sprinkler has been obstructed. Three blue cans, not a button sequence.
  c(53,.84,70,12,1.68,J,28,11.1);c(53,1.86,70,11.7,.68,C,28);c(53,2.54,70,11.2,.76,D,28);
  collide(53,1.46,70,18,2.92,18);shade(53,70,32,31);
  c(53,5,70,1.44,5.34,G,12);c(53,7.68,70,3.57,.74,M);
  for(let j=0;j<24;j++){
   let f=j*tau/24;
   b(53+11.57*sin(f),.92,70+11.57*cos(f),2.09,1.5,.49,j%3?0x419a91:O).rotation.y=f
  }
  const targets=[[28,0,42],[58,13,92],[95,8.42,33]];
  task('garden','April showers','Blast the blue cans clogging three copper pipes. Look by the citrus pots, on the potting bench and on the swing.',28,1,42);
  targets.forEach(([x,y,z],j)=>{
   c(x,y+.19,z,1.82,.38,0xcd8247,12);
   line(x,y+.21,z,x+3.72,y+.21,z,.32,O);line(x+3.72,y+.21,z,x+3.72,max(.26,y-1.6),z,.31,O);
   if(won('garden')||won('valve'+j))return;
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
  pad(44,85,32);pad(77,26,27);br(85,0,46,'gift',P);br(88,0,46,'balloon',G);br(25,0,60,'block',J)
 }
 yield;
 let express=0;
 // A home furnished with souvenirs, numbered steamer trunks, velvet couches,
 // a miniature railway terminus and a mellow bakelite radio.
 {
  const {b,c,e,collide,line,print,rug,art,shade,act,task,pad,br,run,table,casebox,desk,cup,book,pot,lamp,mail,parcel,tiny,pack,g,pt,sz,sx}=room(2,'Departure lounge');
  const press34=litho34({g,pt,sz,sx});
  rug(58,58,55,41,1);
  // A long framed maritime oil, the shape on the fridge postcard at dusk.
  b(55,35.16,110.25,52,23.8,1.52,D);b(55,35.16,109.34,50.58,22.27,.41,G);
  b(55,35.16,109.07,49.91,21.52,.25,C);press34(0,55,35.16,108.89,47.6,19.84);
  for(let x of [42,68]){
   b(x,47.41,109.67,.43,1.57,.37,G);line(x,47.97,109.67,x,47.97,107.6,.21,B);
   line(x-6,47.79,107.62,x+6,47.79,107.62,.61,O);
   line(x-5.84,47.47,107.49,x+5.84,47.47,107.49,.38,flat(0xffdb91))
  }
  // Low bookcases either side of the hi-fi. Rear spans are solid wall in
  // this room, so there are no window casings behind the record sleeves.
  for(let s of both){
   const x=s<0?14.5:89.5;
   b(x,10.41,108.69,21,20.42,1.72,D,true);
   for(let t of both)b(x+10.29*t,10.22,104.52,.87,20.39,9.99,B,true);
   for(let j=0;j<4;j++)b(x,.65+j*6.66,104.52,21.61,.85,10.34,j===3?O:B,true,.15);
   for(let m=0;m<3;m++)for(let j=0;j<10;j++){
    if((j<4&&m===1)||(m===2&&j>6))continue;
    const X=x+j*1.85-8.44,Y=1.103+6.66*m,H=4.75+.76*sin(j*28+m*48);
    b(X,Y+H/2,103.79,1.71,H,5.18,tones[(j*13+(s<0?m:4))%6]);
    for(let h of [Y+.68,Y+H-.68])b(X,h,101.13,1.6,.17,.22,G)
   }
   shade(x,104,27,16)
  }
  // Suspended gull mobile of bent balsa. A brass ring, paper wings and
  // fine white cotton threads above the low table.
  line(58,50.6,55,58,42.26,55,.116,G);
  line(38,42.23,55,78,42.23,55,.246,B);
  for(let j=0;j<5;j++){
   const x=38+j*10,y=35.17+3.56*sin(j*.9);
   line(x,42.27,55,x,y,55,.061,C);e(x,y,55,.67,.64,2.55,W);
   e(x,y+.34,53.24,.71,.76,.89,W);e(x,y+.37,52.46,.26,.21,.91,G);
   for(let s of both){
    e(x+2.1*s,y+.71,55,2.72,.27,1.05,C).rotation.z=-s*.31;
    e(x+4.26*s,y+1.14,54.86,.92,.23,.57,K).rotation.z=.18*s
   }
  }
  for(let s of both){
   const x=58+s*27.93;
   shade(x,65.25,26,55);b(x,4,65.25,14,6.4,42,M,true,1.04);b(x+5.61*s,11.7,65.25,3.51,15.42,42,N,true,1.42);
   for(let u of both){b(x,7.76,65.25+u*19,15,8.05,4.11,N,true,1.53);b(x+4*s,4.22,65.25+u*17,1.6,8.42,1.62,B,true)}
   // The backs of both settees face the approach from the hallway.
   for(let j of both){
    b(x+7.42*s,11.74,65.25+j*19.83,.41,10.21,.55,G);
    b(x+7.41*s,5.66,65.25,.37,.46,39.62,G);
    b(x+7.42*s,16.84,65.25,.37,.45,39.62,G)
   }
   for(let j=-1;j<=1;j++){
    b(x+7.42*s,11.1,65.25+11.44*j,.33,5.55,5.55,0x295283).rotation.x=pi*.25;
    e(x+7.65*s,11.1,65.25+11.44*j,.23,.53,.53,G);
    b(x-s,8.04,65.25+11*j,11.5,2.32,10.97,A,true,.83);
    b(x+3.72*s,13.78,65.25+11*j,3,9.6,11.12,M,true,1).rotation.z=.15*s;
    if(j===s)b(x+.29*s,12.62,65.25+11*j,3,7.8,8.74,s===1?G:P,true,1.04).rotation.z= -.45*s
   }
  }
  table(58,57,17,24,7.5);cup(53,7.58,63,M);book(60,7.56,55,J);book(60,8.23,55,G);mail(60,8.91,55);
  // A compact wood receiver on the slatted record console, sized for
  // the captain's hands. The scale pointer lights when the fuse is installed.
  desk(52,99.82,44,18.64,8.1,B);
  for(let s of both)for(let i=0;i<10;i++)b(52+s*(11.74+.98*i),4.16,90.03,.41,5.26,.32,B);
  b(52,4.11,89.91,19.12,5.62,.27,N);
  for(let j=0;j<7;j++){b(44.35+j*2.57,3.87,89.73,2.27,4.49,.23,tones[j%6]);b(44.35+j*2.57,5.14,89.53,1.48,.46,.24,C)}
  b(52,11.74,95.42,13.65,7.04,6.72,O,true,.73);
  b(52,11.83,92.13,12.97,6.24,.54,D,false,.25);
  b(52,11.87,91.79,12.22,5.75,.24,B,false,.16);
  for(let j=-4;j<=4;j++)b(49+.476*j,11.82,91.57,.246,4.55,.235,O);
  b(54.63,13.01,91.56,5.83,2.76,.18,G);
  press34(3,54.63,13.02,91.429,5.44,2.37);
  for(let j of both){
   c(54.61+j*1.53,10.51,91.27,.84,.93,G,16).rotation.x=pi/2;
   c(54.61+j*1.53,10.51,90.74,.673,.15,C,16).rotation.x=pi/2;
   b(54.61+j*1.53,10.91,90.63,.1,.48,.18,N)
  }
  b(52,8.33,95.43,13.74,.54,6.83,N,false,.13);
  line(56,15.1,97,60.3,23,97,.11,N);e(60.3,23,97,.25,.25,.25,G);
  line(57.7,9,98,63,8.34,100,.137,K);line(63,8.34,100,63,8.34,109.26,.134,K);
  lamp(36,8.1,97,J);
  for(let j=0;j<4;j++)book(66,8.13+.68*j,95,tones[j],7.28,7.28);
  press34(2,66,10.874,95,6.74,4.62,1);
  let lampBox=new T.Group();
  cube(lampBox,0,0,0,.12,1.91,.14,flat(0xffe460));
  const dial=pack(lampBox,54,13.11,91.35);
  run((dt,t)=>{dial.visible=!!won('radio');if(dial.visible)dial.position.x=-(94.71+1.75*sin(t*2.3))});
  task('radio','Northstar calling',()=>won('fuse')?'Install the brass fuse in the lounge radio.':'The lounge radio needs a fuse. The dispatch office keeps spares above its pigeonholes.',52,9,90);
  act(52,9.2,90.5,'Tune the radio',()=>{
   if(!won('fuse'))return h.say('A scratch on the dial','“No power. Borrow the spare fuse above the sorting boxes in Dispatch.” Someone tiny signed it with an inky paw.');
   win('radio','Northstar calling',530);h.say('Northstar calling','“Mayday! I can see home, but the landing lights are out.” A mouse squeaks. “Try our signal lamp in the weather room. The lens is under the bed in the Cloud bedroom.”')
  },5.34);
  casebox(21,88,12,8,4,N);casebox(21,98,10,9,7,O);pad(62,84,30);pot(94,0,91);
  // The travel piano. Step on three broad ivory keys to bring the clockwork birds out.
  shade(29,19,35,28);b(29,10,12.93,29,20,21.14,D,true,.47);b(29,20.48,12.93,30,1.1,21.88,O,true,.33);
  const keyTop=airKey57;
  b(29,16.15,24,23,7.4,1.61,B);b(29,keyTop-1.06,27,28,1.2,8,D,true);
  print(9,29,16.32,25,8.5,5.6,4);
  for(let x of [16.91,41.09]){
   b(x,(keyTop-1.6)*.5,29,1.37,keyTop-1.6,1.39,B,true);
   b(x,1.22,29,1.86,2.44,1.96,G);
   line(x,keyTop-1.59,29,x,2.61,23,.36,O);
   b(x,16.31,23.58,1.82,7.27,1.13,O,true,.22)
  }
  for(let j=-1;j<=1;j++){
   line(29+j*.89,.51,23.52,29+j*.95,.73,27.57,.23,G);
   b(29+j*.95,.81,27.77,.69,.32,1.28,G)
  }
  // Four short wind-up perches echo the strips on the receiver.
  for(let s of both)for(let j=0;j<5;j++)b(29+s*(5.75+j*1.31),16.32,24.99,.32,5.42,.39,G);
  for(let j=0;j<14;j++){
   b(16+2*j,keyTop-.27,28,1.91,.54,6.84,W);
   if([0,1,3,4,5].includes(j%7))b(16.98+2*j,keyTop+.34,26,.92,.96,4,K)
  }
  collide(29,keyTop-.24,28,28,.65,7);
  casebox(9,24,11,7,4,R);casebox(11.1,24,6.4,6.5,4.23,N,4);pad(48,24,30);
  let songbirds=[];
  for(let j=0;j<3;j++){
   const x=18+j*11,k=[G,R,J][j];
   c(x,keyTop+.11,29.54,.79,.18,k);
   let q=new T.Group();ball(q,0,1,0,1.26,k);ball(q,0,2.44,.39,.97,k);
   for(let s of both)ball(q,.4*s,2.56,1.22,.17,N);
   cyl(q,0,2.27,1.79,.02,.93,G,6,.42).rotation.x=pi/2;
   const bird=pack(q,x,20.9,18);bird.visible=!!won('bird'+j);songbirds.push(bird)
  }
  task('birds','Birds on the keys','Find the piano and jump across all three inset jewels on the white keys.',29,keyTop+.69,29);
  run((dt,t,x,y,z)=>{
   for(let j=0;j<3;j++){
    let bird=songbirds[j];
    if(!bird.visible&&abs(x-18-j*11)<1.57&&abs(z-29.54)<2.27&&abs(y-keyTop-.085)<.42){
     bird.visible=true;tag('bird'+j);
     if(songbirds.every(o=>o.visible))win('birds','Birds on the keys',460);else h.toast('A new voice','Another tiny bird popped out!')
    }
    if(bird.visible){bird.position.y=20.99+max(0,sin(t*4+j))*1.1;bird.rotation.y=.37*sin(t*2+j)}
   }
  });
  // Red trunk with a waiting baggage clerk.
  casebox(14,68,13,10,4.1,R);casebox(14,78,11,8,3.4,C);
  const clerk=tiny(14,4.17,68,N);run((dt,t)=>{if(!still41(h,clerk))clerk.rotation.y=pi+.23*sin(t*2.7)});
  act(14,2,61.9,'Give Porter the parcel',()=>{
   if(won('express'))return h.say('Porter','“You saved my connection. A package for a mouse used to take weeks!”');
   if(express>time){express=0;win('express','Last connection',620)}
   else h.say('Porter','“I cannot miss the last flight! My package is still at the blue trolley in the dispatch office across the hall.”')
  },5);
  br(36,keyTop+.03,30,'can',R);br(52,7.57,50,'can',J);br(19.5,0,52,'gift',G);br(96,0,66,'balloon',G);br(97,0,62,'balloon',P)
 }
 yield;
 // The sorting den. A long writing bureau, stamp collection and working belt.
 {
  const {b,c,e,collide,line,print,rug,art,shade,act,task,pad,br,run,table,casebox,desk,cup,book,pot,lamp,mail,parcel,tiny,pack,X,Y,Z,g,pt,sz,sx}=room(3,'Dispatch office');
  const press34=litho34({g,pt,sz,sx});
  rug(54,55,42,32,0);art(22,28,2.09,3,18,24,true);
  // An actual open bank of sorting drawers. Runners, parcel screens
  // and registration tags face the aisle. Empty slots remain enterable.
  shade(18,101,38,27);b(18,13,108.92,32.56,26,1.04,D,true);
  for(let j=0;j<6;j++){
   const y=.61+j*5.09;
   b(18,y,101.42,32.61,.57,15.85,B,true);
   b(18,y,93.44,32.66,.64,.29,O)
  }
  for(let j=0;j<=6;j++)b(2.13+5.29*j,13,101.5,.54,26,15.83,B,true);
  for(let j=0;j<5;j++)for(let k=0;k<6;k++){
   let x=4.775+5.29*k,y=.93+j*5.09,n=(k*7+j*3)%5;
   if(n<3){
    b(x,y+1.66,99.25,4.32,3.16,8.38,[C,W,H][n],true);
    press34(n===1?1:4,x,y+1.66,94.99,4.11,2.84);
    b(x+.23,y+1.61,99.1,.24,3.34,8.47,R)
   }
   if(n===4){
    b(x,y+1.76,101.55,4.36,3.52,14.78,O,true);b(x,y+1.76,94.09,3.05,1.41,.24,G);
    b(x,y+1.76,93.89,2.49,.86,.18,C);b(x,y+1.76,93.76,1.54,.22,.13,N)
   }
   if(n===3&&j===1)b(x,y+.73,101.41,3.91,1.33,9.74,P,true,.24)
  }
  b(18,26.48,101.42,33.4,1.11,16.71,O,true,.37);
  lamp(11,27.05,98,M);parcel(29.5,101,O,27.08);
  // Old tide chart on a pinboard with twine and pins for each landing.
  b(95,28.42,1.65,25.71,17.66,.74,B);b(95,28.42,2.17,24.94,16.74,.38,O);
  press34(2,95,28.39,2.426,22.8,14.33,4);
  for(let [x,y] of [[85,22.58],[85,34.4],[105,22.58],[105,34.4]])e(x,y,2.61,.27,.28,.36,R);
  // A bronze, spring-loaded scale. A little blue bag of outgoing post.
  b(45,1.24,100.1,9.2,2.48,8.69,M,true,.41);
  b(45,5.67,103,8.22,9.16,2.7,M,true,.55);c(45,4.02,98,.88,4.48,G);
  c(45,6.02,98,4.23,.49,G);collide(45,5.91,98,6.85,.57,6.85);
  c(45,7.94,101.64,3.76,1.41,N,26).rotation.x=pi/2;
  c(45,7.96,100.86,3.39,.23,C,28).rotation.x=pi/2;
  for(let j=-5;j<=5;j++){
   const a=j*.407;line(45+sin(a)*2.37,7.96+cos(a)*2.37,100.68,45+sin(a)*3.06,7.96+cos(a)*3.06,100.68,.109,K)
  }
  line(45,7.96,100.55,46.34,10.08,100.55,.172,R);e(45,7.96,100.41,.34,.34,.26,G);
  for(let j=0;j<3;j++)mail(45,6.24+.17*j,97.7,4);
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
  lamp(86, paperY+.04,86,J);cup(59,paperY+.03,80,M);mail(64,paperY+.05,84,9);
  // A portable typewriter with a red carriage return and a carbon copy.
  b(73,paperY+.65,82,7.24,1.24,6.21,N,true,.25);
  b(73,paperY+2.28,83.62,7.24,2.02,2.9,M,true,.23);
  c(73,paperY+3.15,83.19,.53,8.51,K,14).rotation.z=pi/2;
  b(73,paperY+4.52,83.82,3.71,4.26,.161,W);print(9,73,paperY+4.52,83.73,3.67,4.18);
  b(69.55,paperY+3.62,83.25,1.81,.23,.3,R);
  for(let j=0;j<3;j++)for(let k=0;k<8;k++)c(70.5+.715*k,paperY+1.35+j*.156,79.59+j*.77,.254,.23+.3*j,C,8);
  b(73,paperY+1.4,79.03,3.12,.28,.34,C);
  for(let j of both){
   c(73+2.35*j,paperY+2.44,82.83,.76,.23,D,16);
   c(73+2.35*j,paperY+2.58,82.83,.34,.099,G,14)
  }
  c(73,paperY+2.74,82.8,.061,4.24,N).rotation.z=pi/2;
  b(82,paperY+.29,79,4.61,.56,6.43,C,true,.078);
  press34(1,82,paperY+.61,79,4.41,2.99,1);
  for(let j=0;j<3;j++){
   line(78+j*.47,paperY+.094,86,78+.47*j,paperY+.094,83.06,.11,j===1?M:R,6);
   line(78+j*.47,paperY+.094,83.06,78+.47*j,paperY+.094,82.76,.069,C,6)
  }
  // The parcel-belt's blue enamel motor case protects the floor-level gear train.
  b(92,2.4,30.44,11.6,4.81,4.02,M,true,.51);
  for(let j=-4;j<=4;j++)b(92+j*.85,2.12,32.5,.48,2.51,.22,N);
  line(89,4.62,29.6,89,6,27,.28,G);
  for(let s of both){
   b(78,4.9,23+s*6.48,39.67,.5,.42,C);
   for(let j=-5;j<=5;j++)c(78+j*3.54,5.95,23+s*5.19,.281,.44,G,9).rotation.x=pi/2
  }
  pad(47,82,33);mail(77,.08,68);mail(81,.09,60,4);
  act(73,paperY+2,80,'Trace the address',()=>h.trace34(),4.1,()=>!!h.get('nib34')&&!h.get('ink34'));
  act(73,paperY+2,80,'Read the carbon copy',()=>h.say('From the desk of W. Finch','“The little plane keeps flying after the spring runs down. I have seen it change direction to follow a voice. If I tell anyone, they will take it away.”'),4.1,()=>!h.get('nib34')||!!h.get('ink34'));
  // Motorized routing table with a delivery cart waiting at its end.
  b(78,4.63,23,44,1.62,13,M,true,.49);b(78,5.44,23,42,.64,10.1,K,true);
  for(let s of both)for(let d of both)b(78+s*19,2.28,23+d*4.8,1.34,4.56,1.37,N,true);
  for(let i=0;i<21;i++)c(58+i*2,5.97,23,.71,10.2,A,16).rotation.x=pi/2;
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
  for(let i of both)for(let k of both){
   c(43+4.8*i,1,27+4.24*k,1.12,.53,K,17).rotation.x=pi/2;
   c(43+4.8*i,1,27+4.55*k,.54,.13,G,16).rotation.x=pi/2
  }
  for(let i of both)b(49.2,9.66,27+3*i,.79,2.64,.81,C);
  line(49.2,10.97,23.8,49.2,10.97,30.2,.52,N);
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
  for(let j=0;j<3;j++){parcel(13+8*j,13,tones[j]);parcel(13+8*j,21,O);mail(13+8*j,4.24,21,4)}
  parcel(17,17,C,4.22);parcel(25,17,J,4.22);
  for(let j=0;j<4;j++){br(90+j*3.6,0,48,'can',tones[j]);br(10+j*3.91,0,68,'block',tones[3-j])}
  br(36,0,71,'balloon',R);br(37,0,69,'balloon',G);pot(95,0,96)
 }
 yield;
 // A single little atlas shared by all four rooms. The field notes, child’s
 // drawing and navigation chart all show the same sea stack and striped tower.
 const charts34=new T.MeshLambertMaterial({map:tex(1024,512,(d,w,h)=>{
  const sky='#99cbd8',foam='#fff8df',navy='#1b3950',coral='#e85237',sun='#f4b931',brass='#bea568',hill='#4c887b',paper='#f4dfad',r=seed8(2617);
  function path(k,q,w=1,fill=false){
    d.beginPath();for(let i=0;i<q.length;i+=2)d[i?'lineTo':'moveTo'](q[i],q[i+1]);
    d.lineWidth=w;d.strokeStyle=d.fillStyle=k;fill?d.fill():d.stroke()
  }
  function disk(k,x,y,r){d.fillStyle=k;d.beginPath();d.arc(x,y,r,0,tau);d.fill()}
  function word(k,x,y,n,t){d.fillStyle=k;d.font='bold '+n+'px Nun, sans-serif';d.fillText(t,x,y)}
  const lamp=(x,y,f)=>{
    d.save();d.translate(x,y);d.scale(f,f);
    path(navy,[-61,11,-42,-6,-27,1,-15,-10,25,-11,59,11],1,true);
    path(foam,[-22,0,-12,-94,12,-94,22,0],1,true);
    for(let j=0;j<3;j++){
      let y=-88+j*32,l=22+y*.11;
      path(coral,[-l,y,l,y,l+2,y+16,-l-2,y+16],1,true);
      disk(navy,0,y+7,3)
    }
    path(navy,[-18,-93,18,-93],7);
    path(sun,[-9,-104,9,-104],14);
    path(navy,[-18,-111,0,-127,18,-111],1,true);
    d.restore()
  };
  for(let j=0;j<4;j++){
   d.save();d.translate((j%2)*512,(j>>1)*256);d.beginPath();d.rect(0,0,512,256);d.clip();
   d.fillStyle=[sky,'#184368',foam,'#183c5c'][j];d.fillRect(0,0,512,256);
   if(j<2){
    for(let i=0;i<=512;i+=16){path('#ffffff4a',[i,0,i,256],.8);if(i<=256)path('#ffffff4a',[0,i,512,i],.8)}
    let land=(x,y,w,h)=>{
     let p=[];for(let i=0;i<=72;i++){let a=i*tau/72,s=1+.17*sin(4*a)+.14*cos(9*a)-.12*r();p.push(x+cos(a)*w*s,y+sin(a)*h*s)}
     path(j?sky:foam,p,6);path(j?hill:paper,p,1,true);path(j?'#ffc77780':hill,p,1.8)
    };
    for(let c of j?[[77,88,61,56],[130,175,31,61],[217,83,22,42],[241,137,32,50],[319,82,89,46],[399,174,26,24],[331,147,8,15],[209,28,39,21]]:[[23,172,85,154],[445,274,126,85],[237,-39,58,96],[387,95,53,21],[264,176,11,21]])land(...c);
    d.setLineDash([9,5]);path(coral,[68,174,177,138,291,107,390,90],4);d.setLineDash([]);
    for(let [x,y] of [[68,174],[177,138],[291,107],[390,90]]){disk(navy,x,y,7);disk(sun,x,y,4)}
    if(!j){
      word(navy,23,36,17,'FINCH');word(navy,332,142,17,'GULL ROCK');lamp(390,86,.53);
      for(let i=0;i<3;i++){disk(i%2?navy:foam,456,46,27-i*2)}
      path(navy,[457,20,450,47,457,71,464,47],2,true);
      word(navy,21,229,13,'NORTHSTAR   /   NIGHT RUN');
      d.strokeStyle=navy;d.lineWidth=2;d.strokeRect(8,8,496,240)
    }
   }else if(j===2){
    disk(sun,98,71,34);for(let i=0;i<12;i++)path(sun,[98+40*cos(i*.524),71+40*sin(i*.524),98+53*cos(i*.524),71+53*sin(i*.524)],4);
    for(let i=0;i<38;i++)disk(sky,r()*172+303,r()*32+45,10+r()*13);
    for(let i=0;i<5;i++){let p=[];for(let m=0;m<=120;m++)p.push(m*4.3,176+16*i+8*cos(m*.33+i));path(i%2?sky:'#498fad',p,6)}
    lamp(338,194,1.24);
    path(coral,[119,98,185,114,228,102,201,133,117,121,113,92],3,true);
    path(navy,[149,91,203,85,163,111,145,149,172,140,194,117],3,true);
    word(navy,28,222,20,'Jules')
   }else{
    for(let i=0;i<5;i++){
      let x=55+i*100;
      disk(brass,x,130,46);disk(navy,x,130,43);disk(foam,x,130,39);
      for(let k=-16;k<=16;k++){
       let a=k*.16;path(navy,[x+35*sin(a),130-35*cos(a),x+29*sin(a),130-29*cos(a)],k%4?1:3)
      }
      let a=i*1.86+.25;path(coral,[x,130,x+27*sin(a),130-27*cos(a)],4);disk(navy,x,130,5)
    }
    word(foam,144,51,21,'NORTHSTAR   •   WX');word(sun,126,218,14,'PRESSURE    /    TEMP    /    WIND    /    RAIN')
   }
   for(let i=0;i<1250;i++){d.fillStyle=i%2?'#fff8df21':'#43261925';d.fillRect(r()*512,r()*256,r()*6,.94)}
   d.restore()
  }
 })});
 function detail34(i,g,pt){
  const sx=i%2?1:-1,sz=i>5?1:-1;
  const chart=(n,x,y,z,w,h,side=0)=>{
   const geo=side===3?new T.SphereGeometry(w,36,22):new T.PlaneGeometry(w,h),uv=geo.attributes.uv;
   for(let j=0;j<uv.count;j++)uv.setXY(j,(n%2+.007+.986*uv.getX(j))*.5,1-((n>>1)+.993-.986*uv.getY(j))*.5);
   const o=mesh(g,geo,charts34,...pt(x,y,z));
   if(side===1)o.rotation.x=-pi/2;
   else if(side!==3)o.rotation.y=side===2?(sz<0?0:pi):(sz>0?0:pi);
   return o
  };
  const pod=(x,y,z,w,a,d,k)=>{
   const m=mesh(g,new T.SphereGeometry(1,10,7),k,...pt(x,y,z));m.scale.set(w,a,d);return m
  };
  return {chart,pod}
 }
 // The flight library has book stairs, an enormous atlas and a miniature
 // lantern behind its return slot. Quill trades a night pass for a tin of tea.
 {
  const {b,c,e,collide,line,print,rug,art,shade,act,task,pad,br,run,table,casebox,desk,cup,book,pot,lamp,mail,parcel,tiny,pack,pt,g}=room(4,'Flight library');
  const {chart,pod}=detail34(4,g,pt);
  function shelf(x,z,w,num){
   let height=7*num+1,front=z<54?1:-1;
   shade(x,z,w+4,19);b(x,height*.5,z-front*4,w-1.42,height,.82,D,true);
   for(let s of both)b(x+s*(w/2-.62),height*.5,z,1.24,height,9,B,true);
   for(let j=0;j<=num;j++){
    b(x,j*7+.48,z,w+1.21,.96,10.5,O,true);
    b(x,j*7+.53,z+front*5.39,w+.8,.49,.33,G);
    if(j===num)continue;
    let prev=x-w/2+1.3;
    while(prev<x+w/2-3){
     let wid=.69+rng()*1.64,h=4.21+rng()*1.69,k=tones[Math.floor(rng()*6)];
     if(prev+wid>x+w/2-1.18)break;
     let mid=prev+wid*.5,y=7*j+1;
     b(mid,y+h/2,z+front*.98,wid-.055,h,5.91,k);
     b(mid,y+.63,z+front*3.966,wid-.14,.13,.11,j%2?G:C);
     if(wid>1.5)b(mid,y+2.7,z+front*3.965,wid*.61,1.76,.1,D);
     b(mid,y+h-.9,z+front*3.96,wid-.21,.21,.16,0xf5cb76);
     if(wid>1.97)b(mid,y+1.79,z+front*3.96,wid*.69,1.31,.15,C);
     prev+=wid
    }
    collide(x,7*j+3.6,z,w-2.4,5.5,7.92)
   }
  }
  shelf(19,104,28,5);shelf(91,104,29,5);shelf(21,7.22,24,3);
  art(21,35,2.17,2,21,15,true);art(91,28,2.19,8,19,19,true);
  rug(59,58,67,51,0);table(62,62,42,22,airTop57);lamp(78,airTop57+.04,66,M);cup(47,airTop57+.04,68);
  b(61,airTop57+.63,62,21,1.18,14,B,true,.31);
  for(let j of both)b(61+4.98*j,airTop57+1.37,62,9.89,.89,13.29,C,true);
  chart(0,61,airTop57+1.88,62,19.4,12.81,1);
  b(61,airTop57+1.93,62,.22,.09,13.16,B);b(57,airTop57+2,57,.74,.19,7.61,R);
  const quill=tiny(67,airTop57+1.9,59,J);
  run((dt,t)=>{if(still41(h,quill))return;quill.rotation.y=-.31+.28*sin(t*1.8);quill.position.y=52+airTop57+1.92+abs(sin(t*3))*.07});
  task('library','Tea for Quill',()=>won('tea')?'Deliver lemon tea to Quill on the large atlas in the upstairs library.':'Look in the red caddy by the sink downstairs. Take the tea to Quill, keeper of the big atlas.',67,airTop57+2.82,59);
  act(67,airTop57+2.82,59,'Talk to Quill',()=>{
   if(won('library'))return h.say('Quill','“The bookmark fits the drawer under the bed. Ever noticed the tiny mail tubes behind the big books?”');
   if(!won('tea'))return h.say('Quill','“You can borrow my brass bookmark. First, would you bring my lemon tea from the red tin on the kitchen counter?”');
   win('library','Tea for Quill',490);h.say('Quill','“Thank you! Take my brass bookmark. The blue drawer in the Cloud bedroom is stuck, but the bookmark will slip into the catch.”')
  },4.71);
  // Flight of atlases as a second route to Quill.
  // The tilted stacks are hardcover atlases, individually bound with cloth spines.
  for(let i=0;i<6;i++){
    let x=16+i*4.24,y=2.11+i*2.24,z=57+1.1*i;
    let w=4.11,d=6.82;
    shade(x,z,6.4,10);
    collide(x,y*.5,z,w,y,d);
    for(let k=0;k<=(i+1);k++){
      let t=y/(i+2),Y=t*k;
      b(x,Y+t*.5,z,w-.18,t-.09,d-.21,C);
      b(x,Y+t-.05,z,w,.1,d,tones[(i+k)%6]);
      b(x,Y+t*.5,z-d*.5,.98*w,t,.21,tones[(i+k)%6]);
      b(x,Y+t*.53,z-d*.5-.13,w*.56,.14,.08,G)
    }
  }
  // Green leather reader chair. One arm bears the crease of a folded chart.
  shade(63,83,25,24);
  for(let s of both)for(let j of both)b(63+s*6,2.05,83+j*5.87,1.43,4.1,1.41,B,true,.17);
  b(63,5.01,83,16.6,3.11,14.9,D,true,.37);
  b(63,6.91,82.42,15.1,2.18,13.68,0x378478,true,.81);
  b(63,13.36,89,16.42,16.93,3.24,0x245f59,true,1.52);
  for(let l of both){
    b(63+l*7.42,9.17,83,2.44,7.63,14.1,0x246460,true,1.1);
    b(63+l*7.42,12.93,83,2.52,.59,13.91,B,false,.29);
    for(let n=0;n<4;n++)pod(63+l*7.42,6.75+n*1.82,75.94,.22,.22,.15,G)
  }
  for(let j=-1;j<=1;j++)for(let k=0;k<2;k++)pod(63+j*4.68,13.03+k*4.8,87.38,.29,.29,.14,0xad9559);
  chart(0,70.46,13.27,81.5,4.33,3.6,1);
  // The pilot left his reading glasses on the table by his cold tea.
  for(let u of both){
    let t=mesh(g,new T.TorusGeometry(.51,.054,6,22),D,...pt(49.32+u*.66,airTop57+.14,63));t.rotation.x=pi/2;
    line(49.32+u*1.17,airTop57+.14,63,49.32+u*1.29,airTop57+.32,65.37,.058,B)
  }
  b(49.32,airTop57+.18,63,.5,.078,.068,G);
  pad(63,45,34);pad(21,91,47);
  for(let j of both){book(84,0,36+9*j,M);book(84,.69,36+9*j,N);book(84,1.4,36+9*j,P)}
  pot(94,0,79);casebox(88,20,15,8,6,J);
  // Brass globe with a map and meridian.
  c(89,6.46,20,3.7,.94,B);c(89,9,20,.41,5,G);
  const globe=chart(1,89,15,20,5.32,1,3);globe.rotation.z=.37;globe.rotation.y=1.4;
  collide(89,14.21,20,8.55,12,8.55);
  line(89,9.42,20,89,21.41,20,.13,G);pod(89,21.42,20,.49,.49,.49,G);
  const ring=mesh(new T.Group(),new T.TorusGeometry(6.26,.24,8,42),G);
  ring.rotation.y=.92;pack(ring.parent,89,15,20);
  c(54,3.23,104,3.8,6.46,N);c(54,6.77,104,4.22,.79,G);collide(54,3.53,104,6,7,6);
  c(54,.48,104,4.12,.63,B,26);
  b(54,4.59,100.21,4.67,3.18,.72,D);
  // The brass chute joins the low panelling below the window stool.
  line(54,4.95,106,54,4.95,111,1.57,O,20);
  line(54,4.95,108.43,54,4.95,109.16,1.79,G,20);
  line(54,4.95,109.96,54,4.95,110.94,2.11,D,20);
  print(4,54,4.7,99.8,3.86,2.44);
  act(54,3.5,100,'Ride the book return',()=>h.jump(113,53.1,62,pi),4.5,()=>!!won('library'));
  br(54,airTop57+1.89,65,'can',G);br(94,0,50,'block',P);br(41,0,91,'gift',M);br(44,0,93,'gift',J);
  br(11,35.97,100,'balloon',R);br(29,35.97,100,'gift',G)
 }
 yield;
 // A home-built, climbable airport tower. The signal and wind instruments work independently.
 {
  const {b,c,e,collide,line,print,rug,art,shade,act,task,pad,br,run,table,casebox,desk,cup,book,pot,lamp,mail,parcel,tiny,pack,pt,g}=room(5,'Weather room');
  const {chart,pod}=detail34(5,g,pt);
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
  table(52,35,31,16,airTop57,B);print(5,48,airTop57+.06,36,13,11,1);
  b(61,airTop57+.36,38,8.1,.62,8.1,N);c(61,airTop57+1.08,38,2.26,.88,R);
  collide(61,airTop57+.36,38,8.06,.62,8.06);
  // Main feed and exposed ceramic terminals climb the side of the control tower.
  for(let k=0;k<6;k++){
   b(59.6+k*.58,airTop57+.8,34.88,.33,.28,.37,k<3?J:G)
  }
  for(let s of both){
    line(59+s*.45,airTop57+.07,42,59+s*.45,.13,43,.12,s>0?K:R);
    line(59+s*.45,.13,43,59+s*.45,.13,56.7,.12,s>0?K:R)
  }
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
  act(61,airTop57+1.84,38,'Focus the beacon',()=>{
    if(!won('radio'))return h.say('A silent receiver','The dial barely flickers. The aerial wire runs downstairs to the lounge radio.');
    if(!won('lens'))return h.say('Missing lens','A note from Quill says the lens rolled into a locked drawer under the bed. Quill keeps a brass bookmark that opens it.');
    win('vega','Bring them home',620);h.say('The signal returns','“The storm passed! Is that my red biplane?” Our model plane in the hangar can fly again.')
  },4.3);
  task('vega','Bring them home',()=>!won('radio')?'Repair the downstairs radio first.':!won('lens')?'Borrow a bookmark from Quill to open the blue drawer in the Cloud bedroom.':'Focus the beacon at the red button below the control tower.',61,airTop57+1.84,38);
  pad(47,21,34);casebox(28,41,11,8,4,R);casebox(28,32,9,8,7,B);
  desk(33,100.15,41,15.3,14,M);lamp(18,14,97,G);print(5,39,14.08,99,14,10,1);
  // Barograph and a rack of pressure charts. A mechanical trace begins
  // on the drum when the anemometer runs. The needles are a separate plate.
  b(27,17.3,98,10,6.6,8,B,true,.35);
  b(27,17.4,93.95,9.1,5.9,.27,G);
  chart(3,27,17.4,93.72,8.65,5.36,2);
  for(let i=0;i<3;i++){c(24.17+i*2.84,20.86,97.71,.37,.51,G,16);c(24.17+i*2.84,21.22,97.71,.56,.27,N,16)}
  const drum=new T.Group();
  cyl(drum,0,0,0,2.04,4.4,C,24);
  for(let i=0;i<22;i++){
    const a=i*tau/22;
    cube(drum,2.05*sin(a),0,2.05*cos(a),.051,4.34,.05,B);
    cube(drum,2.083*sin(a),.4*sin(a*4)-.33*cos(a*3),2.083*cos(a),.66,.12,.068,R).rotation.y=a
  }
  for(let j of both)cyl(drum,0,2.218*j,0,2.26,.21,G,24);
  const barograph=pack(drum,49,16.34,98.66);
  collide(49,16.34,98.66,3.84,4.72,3.84);
  line(45.1,14.12,98.96,45.1,16.26,98.96,.14,N);
  line(45.1,16.26,98.96,47.63,16.26,97.12,.061,D);
  run((dt,t)=>{if(won('wind'))barograph.rotation.y=.22*t});
  // Wooden instrument cabinet, ledges for spare batteries and a rolled observation log.
  desk(15,13,22,10,13.2,B);shade(15,13,25,15);
  for(let x of [8,15,22]){
   c(x,14.91,13,1.95,3.42,M);
   c(x,16.68,13,2.08,.21,G);c(x,16.92,13,.64,.38,D);
   line(x,15,14.86,x,15,15.04,.88,C,22);
   line(x,15,15.09,x+.5*sin(x),15+.53*cos(x),15.15,.073,R)
  }
  for(let j of both)line(5.12,13.84,9.8+j*.72,24.4,13.84,9.8+j*.72,.527,j>0?C:O,10)
  // A scale model of the lighthouse sits beside the weather charts.
  shade(86,24,26,15);table(86,24,24,13,scale30.cm(76),B);
  let datum=scale30.cm(76);
  b(86,datum+.42,24,21.62,.84,10.46,M,true,.3);
  for(let i=0;i<8;i++)pod(80+1.57*i,datum+1.06,24+.73*sin(i),1.95,.68+1.09*abs(cos(i)),2.72,[0x586374,0x8f8b85,K][i%3]);
  for(let i=0;i<5;i++)c(85,datum+3.08+i*1.53,24,2.04-.16*i,1.53,i%2?C:R,20,2.2-.16*i);
  c(85,datum+10.04,24,1.84,.36,N,20);c(85,datum+11,24,1.13,1.58,flat(0xffde6a),20);
  c(85,datum+12.24,24,.14,.95,N,20,1.76);
  for(let j of both)for(let k of both)c(85+j*.78,datum+11,24+k*.78,.086,1.58,N,6);
  for(let j=0;j<10;j++)pod(77+j*1.82,datum+.87,20.49+sin(j)*.34,.74,.16,.32,W);
  collide(85,datum+6.21,24,3.66,10.75,3.57);
  for(let j=0;j<3;j++){
   let x=92+j*1.58;
   line(x,datum+.91,24,x,datum+3.63,24,.12,D);
   b(x+.51,datum+3.28,24,1.04,.55,.13,[G,R,A][j])
  }

  pad(32,87,33);
  // A fabric windsock secured to a weighted tripod on the open side of the tower.
  for(let j=0;j<3;j++)line(89+6.7*sin(tau*j/3),.29,88+6.7*cos(tau*j/3),89,8,88,.49,N);
  c(89,14,88,.48,28,N);collide(89,14,88,1,28,1);
  for(let j=0;j<5;j++){
   let o=c(89,27.9-.71*j,86-j*3.76,3.59-.42*j,3.84,j%2?C:R,22,3.17-.42*j);
   o.rotation.x=1.385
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
  const {b,c,e,collide,line,print,rug,art,shade,act,task,pad,br,run,table,casebox,desk,cup,book,pot,lamp,mail,parcel,tiny,pack,pt,g}=room(6,'Cloud bedroom');
  const {chart,pod}=detail34(6,g,pt);
  rug(58,45,62,54,0);art(25,25,2.3,6,23,18,true);art(90,25,109.4,3,22,25);
  shade(58,80,54,53);b(58,10.61,105.36,34.7,21.22,9.3,M,true,.8);
  for(let j=-3;j<=3;j++)b(58+5*j,15.1,100.33,4.64,9.68,.84,A,false,.39);
  for(let s of both)for(let d of both){
   b(58+s*13.2,3.34,81.5+d*16.63,2.6,6.68,2.68,O,true);
   if(d===1){c(58+s*16.66,12,102,1.54,24,C);e(58+s*16.66,24.19,102,2,2,2,G)}
  }
  // Jules drew what she could see from the plane. Hold the corners with four
  // separate thumbtacks, just wide of the bed posts.
  b(57,33.9,110.63,28.34,15,.91,N);
  chart(2,57,33.9,110.12,27.38,14.03,2);
  for(let s of both)for(let j of both)pod(57+s*13.1,33.9+j*6.64,110,.19,.19,.21,j<0?G:R);
  const duvet=scale30.cm(171);
  const quilt=airQuilt57;
  // A single solid under the quilt prevents snagging the narrow mattress lip.
  collide(58,quilt-2.45,81.5,duvet,4.9,37.4);
  b(58,quilt-4.1,81.5,duvet,1.62,37.4,M,false,.41);
  b(58,quilt-2.18,81.5,duvet-.15,2.36,37.21,W,false,.94);
  b(58,quilt-.55,76.11,duvet+.3,1.1,26.22,M,false,.49);
  for(let j=-3;j<4;j++)for(let k=0;k<5;k++){
   const x=58+4.2*j,z=65.77+k*5.16;
   b(x,quilt+.05,z,4.17,.21,5.12,[A,M,S,P,J][(j+7+k*3)%5]);
   if(!((j+k)%4))print(6,x,quilt+.21,z,4.02,4.92,1);
   else if((j+k)%2)for(let v of both)b(x+v*.52,quilt+.18,z,.18,.035,1.22,C).rotation.y=.82*v
  }
  for(let j of both){
   b(58+j*7.31,quilt-.14,94.52,13.65,3.52,8.6,C,true,1.56);
   b(58+j*14.76,quilt-2.11,76.21,.69,4.09,25.65,M,true,.3);
   b(58+j*14.76,quilt-3.94,76.21,.75,.35,25.71,G);
   for(let a=0;a<11;a++)b(58+j*15.13,quilt-3.04,64.8+a*2.27,.09,.69,.64,C).rotation.x=pi*.25
  }
  b(58,quilt+.24,88.3,29.74,.76,2.73,W,true,.31);
  b(58,quilt+.64,87.36,29.49,.063,.33,P);
  // A stuffed cloud drifts across the nearest pillow.
  for(let i=-2;i<=2;i++)pod(50+i*1.63,quilt+2.16+(2-abs(i))*.55,93.81,1.57,1.52,1.55,W);
  // Storage drawer pulled partway out from the side.
  b(79,2.37,78,14.06,4.74,19,A,true,.29);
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
  const bunny=tiny(58,quilt+.27,67,G);
  // Brass-framed goggles, round leather ear covers and a real wing badge
  // that stays on the bear after the under-bed search.
  const flightKit=new T.Group();
  for(let j of both){
   cyl(flightKit,j*.45,1.79,1.007,.418,.19,D,16).rotation.x=pi/2;
   cyl(flightKit,j*.45,1.79,1.12,.34,.068,A,16).rotation.x=pi/2;
   cube(flightKit,j*.45+.06,1.86,1.18,.34,.089,.04,W).rotation.z=.69;
   cyl(flightKit,j*1.16,1.74,.42,.53,.28,B,16).rotation.z=pi/2
  }
  cube(flightKit,0,1.79,1.05,.34,.121,.16,D);bunny.add(batch(flightKit));
  const badge=new T.Group();
  for(let j of both)cube(badge,j*.35,.735,.755,.72,.16,.129,C).rotation.z=j*.24;
  cyl(badge,0,.71,.84,.245,.091,G,16).rotation.x=pi/2;
  const wings=batch(badge);bunny.add(wings);wings.visible=!!won('bear');
  run((dt,t)=>{if(!still41(h,bunny))bunny.rotation.y=pi+.29*sin(t*1.61);wings.visible=!!won('bear')});
  act(58,quilt+1.25,67,'Talk to Pipkin',()=>{
   if(won('bear'))return h.say('Pipkin','“Watch closely when the propeller turns. A little red plane flying all by itself!”');
   if(won('pin')){win('bear','Wings for Pipkin',470);h.say('Pipkin','“For me? Wings at last. I promise to send you postcards from every cloud!”');return}
   h.say('Pipkin','“I had a pair of gold pilot wings. I last saw them inside a golden present. Could be under the bed, by the tent, or in the wardrobe.”')
  });
  task('bear','Wings for Pipkin',()=>won('pin')?'Take the gold wings to Pipkin on the quilt.':'A golden package in the Cloud bedroom holds a pair of wings for Pipkin. Check beneath the furniture.',58,quilt+1.25,67);
  // Low, playable crawl space under the bed, open from the foot.
  for(let [x,z] of [[57,86],[16,28],[94,11]])br(x,0,z,'gift',G,()=>{
   if(won('pin'))return;
   if(x===57){tag('pin');h.toast('Gold wings','Take them to Pipkin on the quilt.')}
   else h.toast('Only crumbs','The mice left a trail under the quilt.')
  });
  for(let j=0;j<5;j++)c(56+1.57*sin(j*2.1),.17,55+j*5.4,.73,.24,O,7);
  // striped camping tent and reading corner, open on the gable ends
  for(let j of both){
   b(17+5.71*j,7.82,30.34,.81,19.38,16.81,j===1?P:R).rotation.z=-.625*j;
   for(let k=-1;k<=1;k++)b(17+5.72*j,7.9,30.34+k*5.7,.91,19.38,1.29,W).rotation.z=-.625*j;
   collide(17+10*j,2.44,30.34,2,4.88,16.67);
   collide(17+6.15*j,8.39,30.34,3.12,7,16.67)
  }
  b(17,15.29,30.34,1.38,1.34,18.9,O,true);
  b(17,.63,34,9,1.26,8.2,J,true,.5);mail(17,1.32,35);
  // Foldable poles and scalloped bunting on both entrances of the fort.
  for(let s of both){
    for(let k of both)line(17+.15*s,15.47,30.34+k*8.43,17+s*11.12,.23,30.34+k*8.43,.202,B);
    line(17+s*11.12,.32,21.95,17+s*11.12,.32,38.73,.19,M);
    for(let j=0;j<5;j++){
      let u=17+s*(1.21+2.1*j),v=13.93-j*2.9;
      c(u,v-.81,39.01,.8,1.42,tones[(j+(s+1))%6],3,.02)
    }
  }
  for(let j=-3;j<=3;j++){
    
    // A small strand of firefly lights hangs inside, clear of the roof.
    let a=17+1.9*j,t=7.64-.52*abs(j);
    if(j<3)line(a,t,26,a+1.9,7.64-.52*abs(j+1),26,.062,N);
    else line(a,t,26,24.42,5.3,26,.062,N);
    if(j===-3)line(a,t,26,9.58,5.3,26,.062,N);
    pod(a,t-.28,26,.27,.33,.27,flat(j%2?0xffe363:0xffeee1))
  }
  // Jules has been tracing the route with coloured pencils.
  for(let k=0;k<4;k++){
   const x=22.9+k*.44;
   line(x,.156,31,x,.156,33.49,.148,[R,N,G,M][k],6);
   line(x,.156,33.48,x,.156,33.77,.073,O,6)
  }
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
  pad(46,51,36);pad(99,24,44);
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
  const {b,c,e,collide,line,print,rug,art,shade,act,task,pad,br,run,table,casebox,desk,cup,book,pot,lamp,mail,parcel,tiny,pack,pt,X,Z,Y,g}=room(7,'Model hangar');
  const {chart,pod}=detail34(7,g,pt);
  // Racing pennants, blueprint board, trays of spares and a model strip.
  art(22,30,2.12,7,28,22,true);art(93,24,109,3,21,28);
  b(56,.093,59,24,.186,80,K);for(let s of both)b(56+s*11.18,.232,59,.56,.089,79,C);
  for(let i=0;i<10;i++)b(56,.234,26+7.4*i,.83,.089,3.71,G);
  for(let j=0;j<5;j++)b(48+j*4,.236,21,2.2,.082,2.34,C);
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
  mail(29,14.04,75,9);act(29,15.1,75,'The unsent letter',()=>{
   tag('note');h.say('The unsent letter','“Dear Maisie, I finally finished the little red plane. You were right. With a paperclip on its nose, it flew right out of the window.” A tiny key falls out of the fold.')
  },4.64);
  pad(27,63,32);
  for(let i=0;i<3;i++)casebox(26,42-i*9,12,8,3.7+i*3.4,tones[2-i]);
  desk(22,9.69,29,14,13.19,M);
  for(let j=0;j<3;j++){c(13+j*8,14.3,10,2.77,2.22,[R,J,C][j]);c(13+j*8,15.47,10,2.84,.26,G)}
  for(let j=0;j<4;j++){
   parcel(81+8.85*(j%2),30+7.41*(j>>1),j%2?C:O);br(81+8.85*(j%2),4.23,30+7.41*(j>>1),'block',tones[j])
  }
  // Wall-mounted profile of the prototype. Copper tube, tensioned silk
  // ribs and the two halves of the wooden spars still in their jigs.
  for(let Y of [16,27.7])b(57,Y,1.27,36,1.34,.68,D);
  b(57,21.92,1.88,39.12,15.73,.82,B,true,.27);
  b(57,21.92,2.39,37.24,13.82,.33,N);
  for(let j=-1;j<=1;j++){
    let y=22+j*5.42;
    for(let x=40;x<75;x+=1.61)pod(x,y,2.582,.101,.101,.042,O)
  }
  for(let j of both){
   const x=57+j*8.53;
   b(x,21.94,3.243,16.02,.33,.49,G);
   for(let k=0;k<10;k++){
     const u=57+j*(1.6+1.53*k);
     b(u,21.94,3.16,.17,6.78-k*.29,.52,C);
     if(k<9)for(let t of both)line(u,21.94+t*(3.39-k*.145),3.16,u+1.53*j,21.94+t*(3.245-k*.145),3.16,.114,O)
   }
   for(let t of both)b(x+t*3.72,21.92,2.98,.39,.54,.94,B)
  }
  // Wall bench with three blue tins, a hand plane, a vise and pine shavings.
  b(30,14.26,87,4.65,.48,1.91,K,false,.21);
  b(29.24,14.95,87,1.37,1.48,1.65,M,false,.27).rotation.z=.23;
  line(28.08,14.13,87,28.38,15.21,87,.39,B);
  line(31.64,14.15,87,31.64,14.96,87,.46,O);
  for(let i=0;i<6;i++){
    const curl=mesh(g,new T.TorusGeometry(.258,.054,5,14,4.86),C,...pt(15+i*.77,14.31,76.7+sin(i*2.73)));
    curl.rotation.y=i*.69
  }
  b(23,14.43,88.36,3.01,.83,2.21,N,true,.16);
  for(let j of both)b(23+j*1.17,15.28,88.45,.75,1,2.34,M,true,.11);
  line(23,14.44,88,23,14.44,90.14,.21,K);
  line(22.26,13.49,90.14,23.75,15.41,90.14,.119,N);
  // A sticker-covered flight case and the six braced ribs of the practice wing.
  desk(91,101,24,12,scale30.cm(75),M);
  let d34=scale30.cm(75);
  b(91,d34+.33,101,20,.65,8.1,B,true,.21);
  chart(0,91,d34+.68,101,18.8,7.35,1);
  for(let k=0;k<6;k++){
    let x=84+k*2.65;
    line(x,d34+.7,98,x,d34+2.11,100,.167,C);
    line(x,d34+2.11,100,x,d34+.7,103,.167,C);
    b(x,d34+.824,100.5,.19,.28,5.24,O)
  }
  line(83.91,d34+2.11,100,97.46,d34+2.11,100,.202,G);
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
  // Stitching on the rudder, an open engine, wing roundels and bracing wires.
  for(let s of both){
   for(let k=0;k<3;k++){
    const r=[1.61,1.15,.65][k],tint=[N,C,R][k];
    cyl(body,s*7.64,3.311+.039*k,2.03,r,.063,tint,24);
    cyl(body,s*7.64,-3.311-.039*k,2.03,r,.063,tint,24)
   }
   for(let t of both){
    const a=new T.Vector3(s*9.71,-2.81,2.11+t*1.81),f=new T.Vector3(s*2.36,2.88,2.11+t*1.81);
    const rod=cyl(body,...a.clone().lerp(f,.5).toArray(),.053,a.distanceTo(f),B,6);
    rod.quaternion.setFromUnitVectors(up,f.sub(a).normalize());
    cube(body,s*2.36,2.05,2.11+t*1.81,.153,2.12,.17,N)
   }
   for(let k=-5;k<=5;k++)cube(body,k*1.88,3.309*s,2.034,.062,.044,5.02,0xffdc83);
   cube(body,s*.37,2.73,-7.06,.13,.33,3.46,G);
   cube(body,s*.37,3.41,-7.05,.14,.45,3.52,N)
  }
  for(let j=0;j<9;j++){
   const a=tau*j/9;
   cyl(body,1.6*sin(a),1.6*cos(a),8.89,.334,.79,K,10).rotation.x=pi/2;
   cyl(body,1.6*sin(a),1.6*cos(a),9.27,.246,.11,G,10).rotation.x=pi/2
  }
  // Maisie's real paper clip, bent across the lower cowl.
  for(let x of [-.36,.36])cube(body,x,-1.31,7.27,.097,.116,2.16,C);
  cube(body,0,-1.31,8.35,.78,.14,.14,C);
  ball(body,0,0,9.6,1.04,G);const craft=pack(body,56,5.68,30);
  const prop=roundBox(craft,0,0,9.55,.71,9.61,.48,N,.23);prop.rotation.z=.59;
  let started=-100;
  run((dt,t)=>{
   let age=t-started;
   lit.visible=!!won('flight');prop.rotation.z+=dt*(age>=28?.23:27);
   if(age>=28){craft.position.set(...pt(56,5.68,30));craft.rotation.set(0,0,0);return}
   let u=clamp(age/28,0,1),a=tau*2*u,q=sin(pi*u),x=56-27*q*sin(a),y=5.68+24*q+8.2*sin(pi*q),z=59-29*cos(a);
   let dx=-27*(cos(pi*u)*.25*sin(a)+q*cos(a)),dz=29*sin(a),angle=atan2(dx,dz);
   craft.position.set(...pt(x,y,z));craft.rotation.set(-.21*cos(pi*u)*min(1,q*7),angle*min(1,q*6),.31*sin(a),'YXZ')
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
   fuse:[62,28.1,109],radio:[-92,9.2,103.5],tea:[-110,17,-106],library:[-107,airAtlas57,-72],
   lens:[-127,53.8,91],vega:[101,airBeacon57,-51],note:[69,67.1,88],flight:[96,55.38,27],
   cart:[82,2.44,40],porter:[-54,2,74.9],bear:[-98,52+airQuilt57+1.25,80],crumbs:[-96,52.2,68],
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
