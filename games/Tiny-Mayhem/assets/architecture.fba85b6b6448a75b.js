'use strict';
function* mansionShell26(h){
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
 const levelZ=v36?-9:air?-18:24,backZ=v36?-103:air?-91:-100,half=v36?15.95:39-scale30.cm(scale30.gallery);
 // Return flights share a 20 cm central well. Their outer handrails meet
 // the edge of the gallery, keeping both walkways free of corner posts.
 const gap33=scale30.cm(10), width33=half-gap33, axis33=(half+gap33)/2;
 const floorMat=air?11:8;
 function floor(x0,x1,z0,z1,y,solid=true,material=floorMat){
  let x=(x0+x1)*.5,z=(z0+z1)*.5,w=x1-x0,d=z1-z0;
  if(solid)b(x,y-1,z,w,2,d,cream,true);
  sheet(x,y+.017,z,w,d,0,material,true,0,min(1,w/108),0,min(1,d/110))
 }
 // A monolithic ground floor. The upstairs aperture is open from rim to rim.
 b(0,-1,0,302,2,252,honey,true);
 b(0,103,0,302,2,252,cream,true);
 for(let up=0;up<2;up++){
  const y=52*up;
  for(let j=0;j<4;j++){
   const x=j%2?1:-1,z=j<2?-1:1,id=4*up+j,material=(air?[10,10,9,8,9,8,11,9]:[9,10,8,10,8,9,11,8])[id];
   if(v36&&id===6){
     floor(-150,-39,13,35,52,true,9);floor(-150,-39,103,125,52,true,9);floor(-66,-39,35,103,52,true,9);continue
   }
   if(v36&&id===2){floor(-150,-39,13,125,0,false,9);continue}
   floor(x>0?39:-150,x>0?150:-39,z>0?13:-125,z>0?125:-13,y,up,material)
  }
  for(let x of [-1,1])floor(x>0?39:-150,x>0?150:-39,-13,13,y,up);
  if(v36){
   if(!up)floor(-39,39,-125,-9,0,false);
   else{
     floor(-39,39,-125,-86,52);floor(-39,-34,-86,-27,52);
     floor(18,39,-86,-66,52);floor(-14,39,-66,-27,52)
   }
  }else{
  floor(-39,39,-125,backZ,y,up);
  for(let side of [-1,1])floor(side<0?-39:half,side<0?-half:39,backZ,levelZ,y,up);
  if(!up)floor(-half,half,backZ,levelZ,y,false);
  }
  if(up&&v36){
   floor(-39,39,-27,25,y);floor(-39,39,93,125,y);
   for(let d of [-1,1])floor(d<0?-39:half,d<0?-half:39,25,93,y)
  }else if(up&&sky34){
   floor(-39,39,levelZ,33,y);floor(-39,39,101,125,y);
   for(let s of [-1,1])floor(s<0?-39:half,s<0?-half:39,33,101,y)
  }else if(up&&h.role==='racer'){
   // Open the middle of Bell's entrance all the way to the upstairs cornice.
   floor(-39,39,levelZ,39,y);floor(-39,39,89,125,y);
   for(let d of [-1,1])floor(d<0?-39:half,d<0?-half:39,39,89,y)
  }else floor(-39,39,levelZ,125,y,up);

  if(v36){if(!up)sheet(0,.046,49,23,115,0,13,true)}
  else if(up&&h.role==='racer'){
   sheet(0,y+.045,105,22,20,0,13,true)
  }else if(sky34){
   if(!up){
    sheet(0,.046,19.8,18,36.2,0,13,true);
    // Keep the entry clear except for the doormat.
   }else sheet(0,52.044,113.9,24,15,0,13,true)
  }else sheet(0,y+.045,76,24,65,0,13,true);
  for(let j of [-1,1])sheet(79*j,y+.041,0,14,60,pi/2,13,true);
  yield
 }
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
 // Room-side hinges sit just proud of the trim. A full 180 degree swing
 // takes place in the bedroom or study, never over a gallery or its rail.
 // The pair at the club has half the turning radius to clear its race table.
 function roomDoor30(s,f,y,id,span){
  const paired=id===4;
  for(let hand of paired?[1,-1]:[air||id===6?-1:1]){
   const axis=41.4, offset=.46, angleZ=f*hand, pin=61*f-angleZ*span/2;
   const X=v=>s*(axis+offset+v),Z=t=>pin-angleZ*t;
   const panel=(t,a,v,w,H,d,k,solid=false)=>b(X(v),y+a,Z(t),d,H,w,k,solid);
   const size=span/(paired?2:1),mid=size*.5,stile=paired?.86:1.2,wood=stained29,
    paint=air?(id===3?0x224568:0x418eab):id===0?0x2c695c:id===5?0x2b4755:id===4?0x772e28:id===6?0x984633:0x814e35;
   panel(mid,17.96,0,size-.26,35.52,.76,wood,true);
   for(let v of [-1,1]){
    for(let t of [.15+stile/2,size-.15-stile/2])panel(t,17.96,v*.394,stile,35.47,.082,wood);
    for(let [a,h] of [[1.67,2.91],[15.64,2.27],[34.67,2.06]])panel(mid,a,v*.397,size-.32-2*stile,h,.091,wood)
   }
   const glass=id===0||id===5||paired||air&&id===3;
   for(let [a,H,n] of [[8.79,11.21,paired?1:2],[25.2,16.72,paired?1:glass?3:2]]){
    const w=(size-2*stile-.36)/n,glazed=glass&&a>20;
    for(let j=0;j<n;j++){
     let u=.18+stile+(j+.5)*w;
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
   for(let a of [3.64,17.96,32.29]){
    panel(.06,a,-.43,1.54,1.62,.23,bronze);
    cylY(s*axis,y+a,pin,.185,1.88,brass,12)
   }
   // Small round brass knobs on both sides and a stop for the return knob.
   let latch=size-1.36;
   for(let v of [-1,1]){
    panel(latch,16.08,v*.552,1.28,3.93,.176,bronze);
    panel(latch,16.09,v*.676,1.09,3.74,.104,brass);
    panel(latch,15.29,v*.756,.19,.74,.076,dark);
    orb(X(v*.793),y+15.49,Z(latch),.094,.24,.24,black);
    panel(latch,16.89,v*.89,.32,.35,.45,bronze);
    orb(X(v*1.21),y+16.89,Z(latch),.45,.54,.54,brass)
   }
   panel(size-1.82,.94,-.88,.49,.51,.94,bronze);
   panel(size-1.82,.94,-1.345,.59,.57,.12,black);
   h.shade(X(0),y+.033,Z(mid),5.4,size+4.2,.46)
  }
 }
 if(bell){
  // Square piers, ceiling beams and stepped brackets at the edges of the two galleries.
  for(let [y,z] of [[50,30],[50,98],[102,30],[102,98],[102,-108],[102,-21]]){
   b(0,y-1.28,z,75.6,2.53,3.87,stained29);
   b(0,y-2.66,z,75.6,.46,4.05,dark);
   for(let s of [-1,1]){
    for(let j=0;j<4;j++)b(s*(31.8+.74*j),y-3.45-1.14*j,z,11.51-1.48*j,1.2,3.1,stained29)
   }
  }
  for(let s of [-1,1]){
   b(s*20.76,48.93,64,3.05,2.18,50,stained29);
   b(s*20.76,47.79,64,3.55,.44,50,dark);
   b(s*20.76,100.72,5,3.12,2.46,231,stained29)
  }
  for(let z of [32,70,108]){
   b(-94.28,48.72,z,108.26,2.37,2.95,stained29);
   for(let side of [-1,1])b(-94.28+side*49.5,47,z,8.75,1.21,2.72,dark)
  }
  for(let x of [-111,-76])b(x,48.88,69,2.68,2.23,109,stained29);
  // Leaded light in the porch door and the landing window above.
  for(let [Y,Z,W,H] of [[25.86,121.38,14.74,12.12],[85.61,123.53,31.82,8.08]]){
   for(let u of [-1,1]){
    for(let j=0;j<3;j++){
     const width=W/6,xx=u*(width*(j+.5));
     b(xx,Y,Z,width-.18,H-.33,.18,flat([0xffdb86,0x97d1be,0xf7b067][j]));
     for(let y of [-1,1])b(xx,Y+y*(H*.5-.83),Z-.1,width-.21,1.01,.17,flat([0xc96335,0xffdc82,0x387883][j]));
     b(xx,Y,Z-.16,width*.58,width*.58,.18,j===0?brass:0x42535a).rotation.z=pi/4;
     b(xx,Y,Z-.29,width*.41,width*.41,.16,flat(j===1?0xff9149:0xffedb7)).rotation.z=pi/4;
     b(xx+u*width*.49,Y,Z-.17,.21,H,.27,0x583127)
    }
    b(0,Y+u*(H/2-1.43),Z-.25,W,.21,.23,0x583127)
   }
   b(0,Y,Z-.19,.29,H,.27,0x563329)
  }
  yield;
 }

 const span=(sign,start,end)=>sign>0?[start,end]:[-end,-start];
 for(let upper=0;upper<2;upper++){
  let y=upper*52;
  for(let index=0;index<4;index++){
   let sx=index%2?1:-1,sz=index<2?-1:1,id=index+upper*4;
   if(v36&&(id===2||id===6))facade(sx*150,0,-sx*pi/2,y,id).fill(...span(sx*sz,13,124));
   else facade(sx*150,0,-sx*pi/2,y,id).windowAt(...span(sx*sz,13,124),69*sx*sz);
   let faceZ=facade(0,125*sz,sz>0?pi:0,y,id);if(court&&[4,5,7].includes(courtLayout27(h.role)[id])||!court&&air&&[2,6].includes(id))faceZ.fill(...span(-sx*sz,39,151));else faceZ.windowAt(...span(-sx*sz,39,151),-95*sx*sz);
   const [along,cross]=blueprints28[h.role][id];
   facade(sx*39,0,sx*pi/2,y,id).join(...span(-sx*sz,12,124),false,-sx*sz*61,along);
   const xt36=v36&&id===2?127:94;
   facade(0,13*sz,sz>0?0:pi,y,id).join(...span(sx*sz,40,149),false,sx*sz*xt36,cross);
   const X=facade(sx*39,0,-sx*pi/2,y,8),Z=facade(0,13*sz,sz>0?pi:0,y,8);
   X.join(...span(sx*sz,12,124),true,sx*sz*61,along);
   Z.join(...span(-sx*sz,40,149),true,-sx*sz*xt36,cross);
   if(v36){
    if(along===16)roomDoor30(sx,sz,y,id,along);
    if(sx>0||sz>0)X.lamp(sx*sz*99,27);
    if(!cross&&sx>0)Z.lamp(-sx*sz*71,27)
   }else if(bell){
    if(along===16)roomDoor30(sx,sz,y,id,along);
    if(sz<0||upper&&sx<0)X.lamp(sx*sz*(upper&&sz>0?113:101),28);
    if((upper||sx>0)&&!cross)Z.lamp(-sx*sz*66,26);
   }else{
   if(along===16)roomDoor30(sx,sz,y,id,along);
   if(!sky34&&along<42&&sz>0&&(upper||sx>0))X.frame(sx*96,28,23,14+(sx>0));
   if(along<42&&sz<0&&(!sky34||upper&&sx<0||!upper&&sx>0))X.frame(-sx*96,28,23,14+(sx<0));
   if(!cross&&!(h.role==='pilot'&&(sx<0||id%4===3))){
     const tall=h.role==='racer'&&id===0||h.role==='tea'&&id===1||h.role==='clock'&&id===2;
     Z.frame(-sx*sz*92,tall?36:30,tall?19:22,14+(sz<0))
   }
   else if(cross&&cross<=28)Z.frame(-sx*sz*123,27,19,14+(sx<0));
   }
   yield
  }
  // End windows of the gallery. The front door and service hatch on the
  // lower storey never share wall segments with a window or its trim.
  const front=facade(0,125,pi,y,8),end=facade(0,-125,0,y,8),left=facade(-150,0,pi/2,y,8),right=facade(150,0,-pi/2,y,8);
  end.windowAt(-39,39,0,39);
  left.windowAt(-13,13,0,14);
  if(upper){
   if(v36)front.fill(-39,39);else front.windowAt(-39,39,0,37);right.windowAt(-13,13,0,14)
  }else{
   front.fill(-39,39);
   const R=front.rect;
   R(0,18.13,1.6,22,36,1.45,dark);
   if(!v36)R(0,17.94,2.36,20.2,35.88,.71,air?0xba3641:heroColor);
   front.door(0);
   if(v36){
    for(let d of [-1,1]){
     R(d*4.99,18,2.44,9.94,35.78,.62,0x285664);
     R(d*4.99,23.93,2.78,7.31,16.43,.32,brass);
     R(d*4.99,23.93,2.97,6.73,15.81,.3,0x20334c);
     R(d*4.99,7.66,2.98,7.21,10.48,.58,0x19404d);R(d*4.99,7.66,3.31,6.04,9.39,.24,0x286074);
     for(let j of [-1,1])orb(d*4.99,23.93+j*5.2,121.76,.54,.54,.24,glass);
     R(d*1.53,16.18,3.29,1.52,4.02,.45,bronze);orb(d*1.53,16.14,120.98,.68,.68,.82,brass);
     front.lamp(d*16.12,25)
    }
    R(-4.87,12.91,3.53,6.48,2.02,.27,brass);R(-4.87,12.87,3.74,5.76,1.37,.21,navy)
   }else{
   if(bell)for(let a of [3.8,17.96,32.21]){
    R(-10.64,a,2.81,1.82,1.64,.23,bronze);
    cylY(10.83,a,122.03,.21,1.94,brass,12)
   }
   for(let s of [-1,1]){
    if(sky34){
     R(s*3.68,7.69,2.77,6.09,9.78,.35,0x922630);
     R(s*3.68,7.69,3.04,4.58,8.47,.3,0xd54539);
     for(let v of [-1,1]){
      R(s*3.31,25.27+v*2.97,3.37,5.99,5.28,.15,flat(v>0?0xffdf9c:0xffb96e));
      R(s*3.31,25.27+v*2.97,3.50,1.61,1.61,.19,cream).rotation.z=pi/4
     }
     front.lamp(18.12*s,25);continue
    }
    R(s*4.52,9.42,2.77,7.83,14.26,.35,air?0x912738:0x195252);
    R(s*4.52,9.42,3.04,6.77,13.05,.3,air?0xd64646:heroColor);
    front.lamp(18.12*s,25)
   }
   if(sky34){
    R(0,25.27,2.81,14.6,13,.5,brass);
    R(0,25.27,3.11,13.21,11.74,.31,navy);
    R(0,25.27,3.43,13.58,.51,.41,cream);R(0,25.27,3.42,.46,12.12,.41,cream);
    R(0,1.09,2.82,15.74,1.54,.37,0xa02b33)
   }else{
   R(0,25.86,2.81,16,13.52,.5,brass);R(0,25.86,3.1,14.83,12.32,.41,glass);
   R(0,25.86,3.37,.72,12.4,.36,white);R(0,25.86,3.37,14.8,.71,.36,white);
   for(let s of [-1,1])R(s*6.15,25.86,3.36,.31,12.4,.35,white);
   }
   front.spots(0,25.96,4,26,27,.14);
   if(sky34){
    R(7.36,15.88,3.1,2.03,4,.39,brass);
    cylY(-7.36,15.88,121.38,.66,1.09,bronze,16).rotation.x=pi/2;
    mesh(g,unit27(16,10),brass,-7.36,15.88,120.82).scale.set(.93,.93,.84)
   }else{
   R(8.28,16.6,3.1,2.31,5,.39,brass);
   b(-8.28,17.5,121.38,1.08,1.09,.77,bronze);
   orb(-8.28,17.5,120.82,.547,.547,.571,brass);
   }
   if(!court){
    R(0,14.88,3.28,10.8,3.37,.46,bronze);
    R(0,14.88,3.57,9.86,2.52,.26,navy);
    R(0,15.57,3.98,10.27,1.96,.46,brass).rotation.x=.22;
    for(let a of [-1,1])orb(a*4.59,15.74,120.79,.207,.212,.169,cream)
   }
   }
   h.box(0,18,122.76,20.68,36,2.51);
   sheet(0,.046,115.8,19.95,9,0,13,true);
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
  for(let sx of [-1,1])for(let sz of [-1,1]){
   // Bullnose end posts mask the join between the east and west wing trims.
   b(sx*38.43,y+24,sz*12.43,1.99,48,1.97,cream,true);
   b(sx*38.43,y+3,sz*12.43,2.47,6,2.39,heroColor,true);
   b(sx*38.43,y+6.25,sz*12.43,2.57,.42,2.5,brass);
   b(sx*38.43,y+45.76,sz*12.43,2.37,3.67,2.42,heroColor);
   b(sx*38.43,y+47.6,sz*12.43,2.83,.6,2.78,brass)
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
 if(!v36)for(let s of [-1,1]){
  for(let z of [levelZ,backZ])post(s*half,52,z);
  rail(s*half,backZ,s*half,levelZ);
  // Edge strip on the exposed slab, visible from the lower floor.
  b(s*(half+.16),50.79,(levelZ+backZ)*.5,1.36,2.42,levelZ-backZ,heroColor);
  b(s*(half+.16),49.51,(levelZ+backZ)*.5,1.54,.47,levelZ-backZ,brass)
 }
 if(v36){
   for(let d of [-1,1]){
     const x=d*half;
     rail(x,25,x,93);
     b(x,50.79,59,1.65,2.58,68,heroColor);b(x,49.46,59,1.82,.33,68,brass);
     for(let z of [25,59,93])post(x,52,z)
   }
   for(let z of [25,93]){
     rail(-half,z,half,z);
     b(0,50.79,z,half*2,2.56,1.5,heroColor);b(0,49.45,z,half*2,.41,1.77,brass)
   }
   // An open projection balcony in the former dining-room wing.
   for(let z of [35,103]){
     rail(-149,z,-66,z);b(-107.5,50.78,z,83,2.61,1.5,dark);b(-107.5,49.4,z,83,.39,1.66,brass);
     for(let x of [-148,-120,-94,-66])post(x,52,z)
   }
   rail(-66,35,-66,103);b(-66,50.78,69,1.61,2.61,68,dark);b(-66,49.42,69,1.73,.38,68,brass)
 }
 if(h.role==='racer'){
  for(let x of [-half,half]){
   rail(x,39,x,89);b(x,50.95,64,1.32,2.43,50,heroColor);
   for(let z of [39,89])post(x,52,z)
  }
  for(let z of [39,89]){
   rail(-half,z,half,z);b(0,50.95,z,2*half,2.43,1.32,heroColor);
   b(0,49.58,z,2*half,.32,1.36,brass)
  }
 }

 if(sky34){
  // An open light court framed by a continuous teak and lacquer balustrade.
  const deep=0x1b3756,teal=0x286873, gilt=0xf1b849, poppy=0xc64339,
    maple=0xd98242, parchment=0xffecbe,rouge=0xbc3e34;
  for(let s of [-1,1]){
   const x=s*half;
   h.shade(x+s*1.64,52.012,67,3.21,81,.38);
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
    h.shade(x,.014,z,11.5,11.5,.61);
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
  const disk=mesh(g,new T.CircleGeometry(21.17,72),new T.MeshLambertMaterial({map:dial}),0,.054,67);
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
    b(36.46*s,93.39,z,3.78,1.38,2.6,heroColor);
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

 const openAt=air?levelZ:backZ,closedAt=air?backZ:levelZ,landingX=air?axis33:0,topW=v36?21:air?width33:22;
 if(!v36){
 rail(-half,closedAt,half,closedAt);
 b(0,50.76,closedAt,2*half,2.48,1.12,heroColor);
 b(0,49.46,closedAt,2*half,.45,1.24,brass);
 for(let s of [-1,1]){
  const u=landingX+s*topW/2;
  if(abs(s*half-u)<.01)continue;
  rail(s*half,openAt,u,openAt);
  b((s*half+u)*.5,50.85,openAt,abs(s*half-u),2.24,.76,heroColor)
 }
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
 if(v36){
   // Quarter-turn stairs wind around the back of the lost property booth.
   flight(-24,0,-19,-1,20,47,28.6,10);
   b(-24,27.48,-76,20,2.24,20,oak,true);
   sheet(-24,28.641,-76,17.6,17.6,0,13,true);
   rail(-34,-66,-34,-86,28.6);rail(-34,-86,-14,-86,28.6);post(-34,28.6,-86);
   for(let d of [-1,1]){
     b(-24+d*8.45,13.4,-84.2,2.68,26.83,2.68,dark,true);
     b(-24+d*8.45,1.21,-84.2,3.16,2.42,3.16,brass)
   }
   const upper=h.stair(-14,28.6,-76,1,0,20,32,23.4,8,13,.121);
   for(let j=0;j<8;j++){
     const x=-12+4*j,Y=28.6+2.925*j;
     b(x,Y-.19,-76,4,.38,20,oak);b(x+1.85,Y+1.34,-76,.31,2.98,20,bone);
     b(x-1.77,Y-.26,-76,.48,.49,20.13,brass);
     h.box(x,Y-.93,-76,4,1.86,20).flight10=upper;
     for(let d of [-1,1]){
       h.box(x,Y+9,-76+10*d,4.01,20,1.35);
       for(let u of [-1,1]){
         b(x+u,Y+9.43+u*.73,-76+10*d,.71,16.07,.71,heroColor);
         b(x+u,Y+10.02+u*.73,-76+10*d,.88,1.28,.88,brass)
       }
     }
   }
   const slope=(z,dy,w,d,c)=>b(2,40.3+dy,z,hypot(32,23.4),w,d,c).rotation.z=atan2(23.4,32);
   slope(-76,-2,1.21,20,dark);slope(-76,.063,.14,13,heroColor);
   for(let d of [-1,1]){
     const Z=-76+10*d;
     slope(-76+5.84*d,.161,.072,.3,brass);slope(Z,16.52,1.44,1.49,dark);slope(Z,15.46,.36,1.57,brass);slope(Z,-.24,2.71,1.39,dark);
     if(d<0)post(-14,28.6,Z);post(18,52,Z)
   }
   const rim=[[-34,-27],[-34,-86],[18,-86],[-14,-66],[-14,-27]];
   for(let [x,z] of rim)if(x!==18)post(x,52,z);
   for(let [x,z,X,Z] of [[-34,-27,-34,-86],[-34,-86,18,-86],[-14,-66,18,-66],[-14,-66,-14,-27],[-34,-27,-14,-27]]){
     if(x!==-34||X!==-34)rail(x,z,X,Z);
     const w=abs(x-X)||1.23,d=abs(z-Z)||1.23;
     b((x+X)/2,50.81,(z+Z)/2,w,2.48,d,dark);
     b((x+X)/2,49.58,(z+Z)/2,w+.14,.38,d+.14,brass)
   }
   rail(-34,-86,-34,-27);
 }else if(air){
  // A real return staircase with a generous flat landing between the flights.
  const steps33=Math.ceil(scale30.stairs/2);
  flight(-axis33,0,-18,-1,width33,43,26,steps33);
  flight(axis33,26,-61,1,width33,43,26,steps33);
  b(0,24.93,-71,half*2+1.6,2.14,20,honey,true);
  sheet(0,26.038,-71,half*2-3,14,0,13,true);
  for(let s of [-1,1]){
   rail(s*half,-61,s*half,-81,26);post(s*half,26,-81);
   b(s*(half-.8),12,-79.5,2.14,24,2.14,dark,true);
   b(s*(half-.8),2.09,-79.5,2.48,4.16,2.44,brass)
  }
  rail(-gap33,-61,gap33,-61,26);rail(-half,-81,half,-81,26);
  h.shade(0,0,-72,66,36,.49)
 }else{
  flight(0,0,-16,-1,22,84,52,scale30.stairs);
  h.shade(0,0,-54,41,116,.53)
 }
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
  panel(0,7.5,33,352,17,1,0xd98f55);
  panel(0,15.86,33,352,1.06,1.24,0xffcd89);
  for(let j=-8;j<=8;j++)panel(j*22,8.55,33,1.41,18,1.54,0xe9ad72);
  if(wall===2){
   panel(0,-.55,105,480,1,47,0x697587);panel(0,-.27,75,475,.86,13,bone);
   for(let j=-9;j<=9;j++)panel(18*j,.019,105,9,.14,.91,white)
  }
  for(let j=-2;j<=2;j++){
   const u=j*111+14,s=.73+.25*random(),v=wall*211+j,x=xt(u-43,72),z=zt(u-43,72);
   grove.push([x,z,s,.87+.32*random()]);
   for(let f=0;f<3;f++)orb(xt(u-14+f*11,45),9+random()*7,zt(u-14+f*11,45),13,10+random()*11,13,farLeaf[(f+wall)%4]);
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
 // Both hanging lanterns use the copper, jade and amber panes in the front door.
 // A rigid central tube carries the weight. The leadwork meets at the ribs,
 // and the shallow glass dish has a second pattern visible from the floor.
 function bellLantern30(z,Y,scale,N){
   const rim=0x56372d, aged=0x93512c, gild=0xdca054, darkJade=0x225855;
   const opal=flat(0xffedbd),jade=flat(0x64b19a),saffron=flat(0xffb552),milk=flat(0xfff6d9);
   const R=6.8,half=pi/N,apothem=R*cos(half),height=Y+scale*7.9;
   const drum=(y,a,h,c,base=a)=>{
    // This is cut glass. Avoid smoothing its deliberately flat sides during the outdoor batch pass.
    const shell=new T.CylinderGeometry(a*scale,base*scale,h*scale,N);
    shell.userData.finished27=1;
    mesh(g,shell,c,0,Y+scale*y,z).rotation.y=half
   };
   const rimBar=(a,u,v,h,w,t,d,c,roll=0)=>{
    let p=b(scale*(v*sin(a)+u*cos(a)),Y+h*scale,z+scale*(v*cos(a)-u*sin(a)),w*scale,t*scale,d*scale,c);
    p.rotation.set(0,a,roll,'YXZ')
   };
   // The canopy is let into the plaster at 102. The straight stem terminates
   // slightly inside each of its two collars, even on the shorter lantern.
   cylY(0,101.78,z,3.12*scale,.55,rim,16);
   cylY(0,101.45,z,2.84*scale,.24,gild,16);
   cylY(0,100.81,z,2.56*scale,1.16,aged,16,1.02*scale);
   cylY(0,100.08,z,1.07*scale,.44,gild,16);
   cylY(0,(100.08+height)/2,z,.25*scale,100.08-height+.18,rim,10);
   drum(7.53,.76,.96,gild);drum(6.82,.89,.54,rim,1.12);
   drum(5.89,1.05,1.44,aged,3.07);drum(5.16,3.18,.32,gild);
   drum(4.14,3.08,1.84,darkJade,7.42);
   drum(3.23,7.54,.46,rim);drum(2.91,7.31,.24,gild);
   drum(2.32,R,1.02,saffron);drum(1.79,R+.12,.22,rim);
   drum(-.39,R,4.27,opal);drum(-2.52,R+.17,.33,rim);
   drum(-2.79,R+.06,.24,gild);
   drum(-3.71,R,1.69,milk,2.14);
   drum(-4.61,2.34,.31,rim);drum(-4.98,2.1,.45,aged,1.12);
   drum(-5.31,1.18,.31,gild);drum(-5.79,.8,.71,rim,.26);
   for(let i=0;i<N;i++){
    const a=i*tau/N,corner=a+half;
    rimBar(corner,0,R,.13,.31,5.64,.27,rim);
    rimBar(a,0,apothem+.07,-.32,1.93,1.93,.16,rim,pi/4);
    rimBar(a,0,apothem+.19,-.32,1.52,1.52,.16,i%2?jade:saffron,pi/4);
    rimBar(a,0,apothem+.28,-.32,.63,.63,.09,milk,pi/4);
    // Each expanding joint lands on a real octagonal vertex.
    const point=(r,y)=>[scale*r*sin(corner),Y+scale*y,z+scale*r*cos(corner)];
    beam(point(2,-4.66),point(R,-2.97),.23*scale,rim);
    beam(point(2.99,5.18),point(7.36,3.34),.21*scale,gild)
   }
   lights.push([0,Y-.8*scale,z,30*scale,26*scale,.21,[1,.66,.26]])
 }
 const center=h.role==='pilot'?-62:air?-46:1;
 if(v36){lights.push([0,73,59,30,40,.32,[1,.64,.38]])}
 else if(bell){
   bellLantern30(64,72,1,8);
   bellLantern30(center,76,.73,6)
 }else if(court){familyLamp27(h,center);lights.push([0,72,center,37,31,.27,[1,.68,.32]])}else{
 for(let y of [101.5,94,87])cylY(0,y,center,y>100?5.65:1.67,.77,brass,14);
 cylY(0,94.5,center,.38,14,bronze,8);
 cylY(0,89.5,center,1.26,8,heroColor,12,2.23);
 for(let [y,r,c] of [[86,12.24,brass],[85,12.11,heroColor],[82,6.8,brass]]){
   ring(g,0,y,center,r,.51,c).rotation.x=pi/2
 }
 for(let i=0;i<8;i++){
  let a=i*pi/4,x=12.1*cos(a),z=center+12.1*sin(a);
  beam([0,93,center],[x,86,z],.21,bronze);
  beam([x,85,z],[x*.56,82,center+(z-center)*.56],.29,brass);
  if(!air||i%2){
   cylY(x,86.42,z,1.59,.54,bronze,9,.51);
   cylY(x,87.75,z,1.37,2.29,glass2,9,1.13);
   cylY(x,88.91,z,1.49,.26,brass,9);
   orb(x,84.2,z,.65,1.78,.62,glass)
  }
 }
 orb(0,81.43,center,4.12,4.08,4.08,glass);
 cylY(0,77.34,center,1.51,1.62,bronze,9,.32);
 lights.push([0,83,center,37,31,.27,[1,.6,.22]]);
 if(air){
  const model=new T.Group();
  for(let j=0;j<4;j++){
   let a=j*pi/2,u=cos(a)*12.25,v=sin(a)*12.25,Y=-10-j*1.1,C=[0xfe5642,0x6fbbdc,0xffb918,0xf3eec1][j];
   cyl(model,u,Y*.5,v,.046,-Y,bronze,4);
   let q=group(model,u,Y,v);q.rotation.y=-a+pi;
   cyl(q,0,0,0,.74,6.23,C,9,.39).rotation.x=pi*.5;
   cube(q,0,.48,.65,8.27,.23,1.52,C);
   cube(q,0,.37,-2.4,3.6,.21,.71,C);cube(q,0,.69,-2.6,.22,1.04,.81,C);
   for(let s of [-1,1])cube(q,s*3.41,.49,.65,.54,.25,1.53,navy);
   cube(q,0,0,3.25,.22,2.28,.33,brass);ball(q,0,.74,-.16,.56,navy);
  }
  const mobile=batch(model);live.add(mobile);mobile.position.set(0,85,center);
  h.tick((dt,t)=>{mobile.rotation.y=(h.get('hall')?t*.43:t*.078)%tau})
 }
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
 if(v36){yield* lantern36(h);yield* bath36(h)}else{
 if(h.role!=='racer'){arrival27(h);yield}else{
 // A grandfather clock gives the entrance hall its own little mystery.
 // The mechanism and the item it needs are persistent per-address.
 const title=air?'The midnight flight':'The thirteenth chime',lost=air?'propeller':'clock key',
   state=()=>h.get('hallKey'),Zclock=96;
 {
  let z=Zclock;
  h.shade(-33,.01,z,18,23,.61);
  b(-33.78,16.83,z,6.26,33.66,12.8,dark,true);
  for(let [y,t,w,d,c] of [[1.09,2.19,8.47,15.41,oak],[2.32,.45,8.62,15.9,brass],[3.43,1.89,7.69,14.36,heroColor],[19.84,.67,7.73,14.41,brass],[20.71,1.08,7.98,14.8,oak],[33.86,.6,7.64,14.12,brass],[34.65,1.07,8.12,14.87,oak]]){
   b(-33.23,y,z,w,t,d,c,true)
  }
  b(-30.49,11.9,z,.59,14.92,10.04,heroColor);
  b(-30.05,11.89,z,.33,13.94,9.03,navy);
  for(let s of [-1,1]){
   cylY(-30.17,12.05,z+5.73*s,.76,15.44,oak,10);
   for(let y of [5.53,18.53])cylY(-30.17,y,z+5.73*s,.89,.82,brass,10);
   cylY(-30.16,36.42,z+5.49*s,.83,2.55,heroColor,8,1.2);
   orb(-30.16,38,z+5.49*s,1.02,1.02,1.02,brass);
   b(-29.83,14.88,z+3.16*s,.14,9.23,.14,brass);
   cylY(-29.83,10.87,z+3.16*s,.63,4.05,brass,8)
  }
  orb(-33.45,34.52,z,3.41,3.93,5.94,dark);
  for(let [x,r,t,c] of [[-30.61,6.44,1.38,brass],[-29.91,5.98,.51,heroColor],[-29.56,5.26,.45,cream],[-29.1,.67,.91,brass]])cylY(x,27.35,z,r,t,c,24).rotation.z=pi/2;
  for(let i=0;i<12;i++){
   const a=i*pi/6;
   b(-29.18,27.35+4.44*cos(a),z+4.44*sin(a),.31,i%3===0?1.28:.84,.37,navy).rotation.x=a
  }
  const hands=group(live,-29,27.35,z);
  for(let a of [1,-.84])cube(hands,0,(a>0?1.92:1.26)*cos(a),(a>0?1.92:1.26)*sin(a),.24,a>0?4.2:2.9,.41,a>0?navy:0xd64533).rotation.x=a;
  const pend=group(live,-29.12,18.8,z);
  cube(pend,0,-5,0,.32,10,.31,brass);cyl(pend,0,-10,0,2.26,.63,brass,15).rotation.z=pi/2;
  cyl(pend,.34,-10,0,1.46,.32,accent,13).rotation.z=pi/2;
  b(-28.98,2.83,z,.66,3.03,3.71,brass);
  orb(-28.52,3.37,z,.37,.69,.73,black);b(-28.58,2.61,z,.61,1.13,.63,black);
  h.tick((dt,t,p)=>{
    pend.visible=hands.visible=p.z>10&&p.y<50&&p.x<48&&p.x>-90;
    if(h.get('hall')){pend.rotation.x=.19*sin(t*3.2);hands.rotation.x-=dt*.16}
  })
 }
 const clues=[
  [court?'A missing minute':'Bell’s last race','“'+(court?'I was about to strike twelve.':'I was timing Bell.')+' A little squeak, a flash of brass and my hands froze. One of the mice took my key up the stairs. It was muttering about a red suitcase at the end of the left corridor.”'],
  ['Ground control','“My four little pilots are ready, but I can barely turn the carousel. I sent my spare propeller up in a little red suitcase. Ask the mouse at the end of the right corridor.”']
 ];
 const hideX=air?131:-131;
 h.task('hall',title,()=>state()?'Return the '+lost+' to the clock by the front door.':h.get('hallClue')?'Find the red suitcase upstairs. Face the stairs from the front door, then take the '+(air?'right':'left')+' corridor.':'What stopped the tall clock beside the front door?',-26,1,Zclock);
 const task=h.tasks[h.tasks.length-1];
 function route(){
  const toBag=h.get('hallClue')&&!state();
  task.p.copy(toBag?h.world(hideX,53,4):h.world(-26,1,Zclock))
 }
 route();
 h.action(-27.8,1.62,Zclock,'Check the clock',()=>{
  if(state()){h.win('hall',title,585);return}
  h.set('hallClue');route();h.say(...clues[+air])
 },5.42,()=>!h.get('hall'));
 function case26(x,y,z,w,c){
  h.shade(x,y,z,w*1.48,10,.43);
  b(x,y+2.65,z,w,5.3,4,c,true);
  for(let d of [-1,1]){
   b(x+d*w*.31,y+2.66,z,.59,5.47,4.15,honey);
   b(x+d*w*.31,y+3.49,z-2.09,.85,1.08,.26,brass);
   b(x+d*1.2,y+5.84,z,.33,1.1,.48,brass)
  }
  b(x,y+6.31,z,2.91,.44,.56,dark);
  b(x,y+.43,z,w+.19,.77,4.13,dark);
  b(x+1.08,y+2.92,z-2.17,1.8,1.31,.18,bone).rotation.z=.22;
  b(x+.96,y+2.96,z-2.31,1.32,.37,.18,heroColor).rotation.z=.22
 }
 for(let y of [0,52])for(let s of [-1,1]){
  let x=131*s,goal=y>0&&x===hideX;if(bell&&!goal)continue;
  case26(x,y,8.34,9.62,goal?0xd33144:heroColor);
  case26(x-8.62*s,y,8.13,6.36,y?oak:accent);
  h.breakable(x-13.78*s,y,6.2,'gift',s>0?0x2a8584:0xe24c4b)
 }
 h.action(hideX,53,5.84,'Open red suitcase',()=>{
  h.set('hallKey');route();h.toast(air?'Spare propeller!':'Lost clock key!','Try the clock near the front door')
 },4.7,()=>!state());
 yield;
 }
 // All traffic and the chase lane fit between these pieces. The gallery's
 // consoles stop well before the door casings and have usable shelf tops.
 function consoleTable26(s,y,z){
  let x=s*33.64;
  h.shade(x,y,z,16,37,.53);
  for(let u of [-1,1])for(let v of [-1,1]){
   let xx=x+u*2.54,zz=z+v*12.12;
   b(xx,y+6.77,zz,1.12,13.54,1.11,oak,true);
   b(xx,y+1.22,zz,1.48,2.46,1.48,dark);
   b(xx,y+2.67,zz,1.39,.51,1.39,brass)
  }
  b(x,y+4.22,z,6.74,.7,25.66,oak,true);
  b(x,y+11.79,z,6.88,2.87,26.41,heroColor,true);
  b(x,y+13.54,z,7.97,.81,28.81,dark,true);
  b(x,y+13.92,z,8.13,.36,28.64,honey,true);
  for(let j=-1;j<=1;j++){
   b(x-3.42*s,y+11.88,z+j*8.59,.64,2.37,8.06,oak);
   orb(x-4.01*s,y+11.88,z+j*8.59,.71,.43,.48,brass)
  }
  for(let i=0;i<8;i++){
   let t=3.37+1.57*random(),c=[heroColor,0xca453b,0x3a8077,0xd5ae73,navy,0x803453][(i+(y?3:0)+(s>0?2:0))%6],v=z-10.48+i*1.33;
   b(x,y+4.59+t/2,v,4.62,t,1.21,c,true);
   for(let hh of [5.05,4.13+t])b(x-2.38*s,y+hh,v,.38,.19,1.18,brass)
  }
  let X=x-.42*s;
  for(let i=0;i<3;i++){
   b(X,y+14.62+i*.97,z-7,5.64,.97,7.38,[accent,heroColor,navy][i],true);
   b(X-.21*s,y+14.64+i*.97,z-7,5.53,.65,7.53,bone)
  }
  if(y&&s>0&&h.role!=='racer'){
   cylY(x,y+14.4,z+6,3.19,.56,heroColor,18);
   cylY(x,y+14.81,z+6,2.79,.25,brass,18);
   let toy=group(g,x,y+14.97,z+6);toy.rotation.y=-pi*.5;toy.scale.setScalar(1.72);
   critter27(h,toy,accent,1);h.box(x,y+16.6,z+6,4.87,4.97,4.87)
  }else if(y&&s>0){
   cylY(x,y+14.43,z+6,2.91,.61,dark);
   cylY(x,y+15.69,z+6,.66,2.44,brass);
   orb(x,y+19.1,z+6,3.32,3.34,3.33,0x487fa7);
   for(let i=0;i<6;i++){
    let a=i*tau/6,u=x+cos(a)*2.8,v=z+6+sin(a)*2.8;
    orb(u,y+19+sin(i*4)*1.03,v,.83,1.52,1.01,i%2?0x6ea66a:0x99b75e).rotation.x=i*.4
   }
   ring(g,x,y+19.1,z+6,3.84,.19,brass).rotation.y=pi*.5;
   h.box(x,y+18.37,z+6,5.64,8.36,6.73)
  }else{
   cylY(x,y+14.43,z+6,2.12,.73,heroColor);
   cylY(x,y+17.21,z+6,.31,5.62,brass);
   cylY(x,y+20.6,z+6,2.08,4.03,glass,12,3.58);
   cylY(x,y+18.76,z+6,3.65,.56,accent,12);
   h.box(x,y+20.64,z+6,5.76,4.04,5.76);
   lights.push([x,y+20.17,z+6,17.6,19.5,.23,[1,.63,.22]])
  }
 }
 consoleTable26(1,0,96);
 if(!sky34){if(!bell)consoleTable26(-1,52,96);consoleTable26(1,52,96)}
 function ficus(x,y,z,sz){
  h.shade(x,y,z,14*sz,13*sz,.61);
  cylY(x,y+3*sz,z,4.19*sz,6*sz,oak,10,2.95*sz);
  cylY(x,y+5.89*sz,z,4.43*sz,1.23*sz,accent);
  cylY(x,y+6.56*sz,z,3.85*sz,.28*sz,dark);
  h.box(x,y+3.29*sz,z,7.56*sz,6.58*sz,7.55*sz);
  cylY(x,y+10*sz,z,.39*sz,7.66*sz,honey,7);
  for(let i=0;i<14;i++){
   const a=i*2.41,y0=y+(8.74+.66*i)*sz,r=(2.64-.075*i)*sz;
   let o=orb(x+r*cos(a),y0,z+r*sin(a),1.56*sz,3.9*sz,.89*sz,[0x68aa48,0x389969,0x257657,0x86b945][i%4]);
   o.rotation.order='YXZ';o.rotation.y=pi*.5-a;o.rotation.x=1.18-.055*i
  }
 }
 for(let y of [0,52]){
  for(let s of [-1,1]){
   if(!bell||y&&s<0||!y&&s>0)ficus(32*s,y,-117,1);
   if(!bell||!y&&s>0)ficus(33*s,y,23,.84);
   if(!bell)h.breakable(33*s,y,-89,'can',heroColor)
  }
  yield
 }
 if(bell){
  // In the pantry a pair of doors connect the breakfast room to the winter garden.
  // The family came in here with muddy boots. A little downstairs washroom
  // conceals the broken outside board. A toy can still traverse this entire route.
  const wood=stained29,ink=0x243443,tile=0x2b736d,copper=0xb86c3b,red=0xb0382f,iron=0x46323a;
  const rb=(x,y,z,w,l,d,k,r)=>roundBox(g,x,y,z,w,l,d,k,r);
  const vase=(x,y,z,r,H,col)=>{
   cylY(x,y+H*.3,z,r,H*.6,col,16,r*.65);cylY(x,y+H*.72,z,r*.55,H*.26,col,16,r);
   cylY(x,y+H*.91,z,r*.55,H*.18,col,16);
   cylY(x,y+H*.99,z,r*.66,H*.08,cream,16);cylY(x,y+H*1.04,z,r*.48,.07,dark,16)
  };
  for(let s of [-1,1]){
   const z=s*8.9,paint=s>0?tile:0x467970;
   // China presses. The two recessed toe kicks leave the central aisle open.
   b(60,7.22,z,32,14.44,5.6,paint,true);
   b(60,1,z-s*2.86,31,1.96,.17,ink);
   for(let j=0;j<4;j++){
    let x=48.24+j*7.84;
    b(x,7.99,z-s*2.83,7.53,11.53,.24,0x174246);
    b(x,8,z-s*3.1,7.18,11.26,.42,0x418580);
    b(x,8,z-s*3.36,5.62,9.69,.18,paint);
    orb(x+(j%2?-2.52:2.52),11.67,z-s*3.71,.37,.37,.51,brass)
   }
   b(60,14.94,z,33.23,1,6.91,cream,true);
   b(60,15.52,z,33.31,.23,7.1,oak);
   h.shade(60,.02,z,43,16,.62);
   if(s<0){
    b(60,28.85,-11.24,32,25.26,.77,wood);
    for(let j of [-1,0,1])b(60+j*15.75,28.81,-9.06,.72,26,5.4,wood,true);
    for(let j=0;j<4;j++)b(60,16.52+j*8.41,-9.16,32.71,.71,5.6,wood,true);
    for(let j=0;j<3;j++)for(let n=0;n<4;n++){
     let x=48.3+n*7.8,y=16.91+j*8.41;
     if((j+n)%3===0){for(let i=0;i<5;i++)cylY(x,y+.26+i*.55,-8.95,2.52,.52,i%2?cream:0xe9ac76,16,2.07)}
     else vase(x,y,-8.81,1.66,5.38+(n%2),[0xf1c997,0x458d80,0xc95939][(n+j)%3])
    }
    b(60,42.5,-9.23,33.42,1.54,6.37,dark)
   }else{
    for(let j=0;j<3;j++){
     let x=49+5.9*j,H=7-j;
     cylY(x,15.68+H/2,8.86,2.51,H,j===1?cream:0xd99448,18);
     cylY(x,15.83+H,8.86,2.64,.52,wood,18);
     orb(x,16.4+H,8.86,.63,.68,.63,brass);
     b(x,18.79,6.31,3.16,1.96,.16,dark);b(x,18.84,6.19,2.4,.48,.11,cream);
     h.box(x,15.7+H/2,8.86,4.5,H+1,4.5)
    }
    // Peg rail. An apron strap and a tea towel hanging freely.
    b(60,33.43,11.2,30,1.72,1.42,wood);
    for(let n=0;n<6;n++)orb(47.54+5*n,33.43,9.89,.49,.49,.77,brass);
    for(let j=0;j<7;j++)b(67.67+j*.97,26.32,9.36-.28*cos(j*2),1.03,13+.37*sin(j),.51,[0xf5d996,cream,0xbe3c3f,cream][j%4])
   }
  }
  cylY(66,49.76,0,1.64,.59,bronze,16);
  cylY(66,49.31,0,1.41,.42,brass,16,.79);
  cylY(66,46.54,0,.17,6.11,bronze);cylY(66,43.1,0,1.06,1.14,dark,12,1.54);
  cylY(66,42.46,0,1.66,.43,brass,16);
  mesh(g,unit27(16,10),glass,66,40.23,0).scale.set(2.83,2.5,2.83);
  lights.push([66,39.81,0,16,17,.25,[1,.61,.32]]);
  // Three short sliding leaves fit on the return, with no swing over the basin.
  for(let s of [-1,1]){
   b(111,25,s*10-.85,2,50,5.98+1.7*s,wood,true);
   b(111,17.63,s*7.35-1.7,2.87,35.26,1.06,cream,true);
   b(111,17.64,s*8.11-1.7,3.43,35.28,.44,brass);
   b(130.65,11.6,s*11.43,37.34,23.2,.63,0x699895);
   for(let j=0;j<8;j++)b(130.65,1.48+2.88*j,s*11.1,37.24,.138,.18,cream);
   for(let j=0;j<6;j++)b(115.1+6.13*j,11.72,s*11.07,.12,22.87,.2,cream);
   b(130.65,23,s*11.26,37.41,.68,.94,cream)
  }
  b(111,42.51,-1.7,2,15,14.01,wood,true);b(111,35.76,-1.7,3.25,1.56,18,cream);
  b(113.51,35.7,1.01,2.16,1.13,20.04,wood);
  for(let i=0;i<3;i++){
   let x=113.03+.59*i,z=7.66+i*.46;
   b(x,35.03,1.01,.48,.37,19.98,brass);
   b(x,17.51,z,.39,34.64,4.88,wood,true);
   for(let f of [-1,1]){
    b(x+f*.212,22.65,z,.067,21.06,3.94,0x96c6bf);
    b(x+f*.209,6.32,z,.063,9.62,3.94,tile);
    for(let y of [15.26,30.11])b(x+f*.247,y,z,.051,.26,4.06,dark)
   }
   if(!i){b(x-.25,16.9,z-1.85,.061,3.12,.83,brass);b(x-.29,16.91,z-1.85,.031,2.38,.44,ink)}
  }
  sheet(130.6,.057,0,37.54,23.98,0,10,true,0,.96,0,.66);
  // Pedestal basin, waste and chrome fittings against the tile wall.
  const enamel=0xfff6df,nickel=0x95adad;
  cylY(122,7,-7.76,2.11,14,enamel,18,2.5);h.box(122,6.71,-7.76,4.52,13.42,4.2);
  orb(122,13.32,-7.32,7.08,2.26,4.34,enamel);
  rb(122,15.04,-7.29,14.15,1.83,8.15,enamel,.81);
  h.box(122,14.23,-7.29,13.92,3.4,7.94);
  orb(122,15.93,-6.77,5.7,.14,2.77,0x9ebfb9);cylY(122,16.07,-6.62,.79,.11,iron,16);
  cylY(122,18.19,-9.95,.45,4.6,nickel,12);b(122,20.36,-8.65,.94,.77,2.99,nickel);
  for(let s of [-1,1]){cylY(122+s*3,16.62,-9.92,.7,1.33,nickel);b(122+s*3,17.42,-9.92,2.03,.39,.6,s>0?0x2b7dae:red)}
  b(122,31,-10.75,16,19.39,1.21,wood);
  b(122,31,-10.08,14.65,18.01,.24,brass);
  b(122,31,-9.87,14.01,17.33,.21,0x97bdbe);
  for(let i=0;i<2;i++)b(118.67+3*i,31.6,-9.73,i?.47:1.63,13.4,.1,0xcce4d9).rotation.z=-.28;
  for(let x of [116.4,122,127.6])orb(x,42,-9.41,1.37,1.37,1.37,glass);
  lights.push([122,41.69,-8.95,19,9,.33,[1,.72,.46]]);
  h.shade(122,.085,-7.53,17,12,.62);
  // Toilet and a half-unrolled paper tube. Clear shot to the crack from the door.
  rb(137,11.6,9,10.81,12,4.26,enamel,.82);
  rb(137,17.84,9,11.37,.76,4.91,white,.29);b(132.76,15.76,6.83,2.35,.73,.61,nickel);
  h.box(137,11.6,9,10.81,13.24,4.26);
  orb(137,5.37,5.26,4.49,3.64,4.91,enamel);
  cylY(137,2.19,6,2.56,4.38,enamel,20,3.61);
  orb(137,8.83,5.19,4.8,.72,5.53,0x417166);orb(137,9.13,5.19,4.73,.74,5.41,0x579084);
  h.box(137,5.04,5.37,8.85,9.79,9.38);h.shade(137,.08,5.52,14,17,.59);
  b(126,12,10.29,6.8,.63,1.89,brass);
  cylY(126,11.68,8.77,2.13,4.18,white,20).rotation.z=pi/2;b(126,8.99,6.66,4.04,5.42,.139,cream);
  for(let i=0;i<3;i++)b(126,6.43+i*.25,6.53,4.02,.068,.11,0xd1b9a3);
  for(let j=0;j<3;j++){
   b(137+j*1.83,31,-10.85,1.94,14.51,.72,j===1?0xf2c266:tile);
   b(137+j*1.83,25,-10.35,1.94,.61,.3,cream)
  }
  b(139,38.38,-10.58,11.37,.63,.7,brass);
  yield;
  // The winter end of the landing. The window seat fits under the sill.
  // Elsie's height was marked on the stile, the old cork helmets get smaller
  // toward the window. Pinning up her ribbon makes this a family display.
  const moss=0x376b5d;
  b(142.75,56.11,0,9.71,8.22,21.72,wood,true);
  for(let i=-1;i<=1;i++){
   b(137.64,56.31,i*6.94,.43,6.33,6.53,dark);
   b(137.3,56.31,i*6.94,.31,5.41,5.74,oak);
   orb(136.88,57.23,i*6.94,.51,.47,.47,brass)
  }
  rb(142.4,61.28,0,10.16,2.02,21.68,moss,.88);h.box(142.4,61.28,0,10.04,2,21.63);
  rb(144,65.14,7.89,6.2,6.75,2.16,red,.74).rotation.x=.21;
  h.shade(141,52.06,0,23,32,.56);
  for(let i=0;i<3;i++){
   b(142.12,62.81+.95*i,-5.04,6.45,.91,7.37,[0xe4a54e,0x983330,ink][i],true).rotation.y=.12*i;
   b(141.98,62.81+.95*i,-5.02,6.47,.54,7.12,cream).rotation.y=.12*i
  }
  const porcelain=0xf3deb1;
  for(let n=0;n<2;n++){
   let x=n?121:103,c=n?red:moss,r=n?3.16:4.13,z=7.6;
   b(x,71.92,10.63,4.13,6.14,2.57,wood);
   cylY(x,72,8.14,.48,5.85,brass,12).rotation.x=pi/2;
   orb(x,74.25,z,1.17*r,r*.91,r,c);
   orb(x-r*.72,73.67,z-.32,.72*r,.29*r,.91*r,porcelain);
   orb(x,72.13,z-.56,.99*r,.45*r,.87*r,ink);
   b(x,74.45,z-r+.09,3.28,1.24,.54,cream);
   for(let i of [-1,1])b(x+i*.98,74.46,z-r-.23,.42,1.03,.31,brass);
   let strap=ring(g,x,70.8,z-.95,r*.58,.18,dark);strap.scale.y=1.26
  }
  // Backboard of the first race. An arched shield and three worn race tags.
  b(-89,64.7,-11.75,22.5,24.9,.42,wood);
  for(let n=0;n<3;n++){
   let x=-89+6.52*(n-1),z=-11.23,y=67.8;
   b(x,y,z,5.5,8.77,.45,[moss,red,0x344463][n]);
   for(let f of [-1,1])b(x+f*2.28,y,z+.3,.21,8.54,.27,cream);
   cylY(x,y+.99,z+.48,1.76,.42,brass,16).rotation.x=pi/2;
   cylY(x,y+.99,z+.73,1.42,.13,n===1?cream:dark,16).rotation.x=pi/2;
   for(let i=0;i<=n;i++)b(x+(i-n*.5)*.68,y+.99,z+.85,.35,1.45,.16,n===1?red:cream)
  }
  for(let f of [-1,1])b(-89+9.82*f,64.7,-11.41,.56,24.19,.33,honey);
  b(-89,77.11,-11.2,23.4,1.06,1.44,dark);
  // Faint pencil marks climb just one side of the frame to the private rooms.
  for(let i=0;i<7;i++){
   let y=67+i*1.48+.28*sin(i),w=i===6?1.72:1.42;
   b(-36.96,y,70.03,.11,.134,w,iron).rotation.x=.072*sin(i);
   if(i%2===0)b(-36.94,y+.21,70.56,.12,.54,.11,red)
  }
  yield;
  // Tiled fireplace on the old cross-passage wall. The sofa faces the TV,
  // with a clear path behind it and a settle at either side of the hearth.
  const cx=-94;
  function hearth(x,y,z,w,H,d,k,solid=false){return b(cx+x,y,14+z,w,H,d,k,solid)}
  hearth(0,25,2.44,38,50,4.87,0xc98453,true);
  hearth(0,1.02,5.43,41,2.04,10.84,iron,true);
  hearth(0,1.99,5.46,41.55,.41,10.97,tile,true);
  h.shade(cx,.083,23,62,19,.59);
  for(let j=-5;j<=5;j++)hearth(j*3.69,2.21,8.62,3.56,.15,4.46,j%2?0x54887d:0x428277);
  hearth(0,15.03,5.1,38.1,25.84,.51,ink);
  for(let i=-5;i<=5;i++)for(let j=0;j<7;j++){
   if(abs(i)<4&&j<5)continue;
   let x=i*3.421,y=4.05+3.54*j;
   hearth(x,y,5.59,3.34,3.44,.52,[0x347268,0x24675a,0x518373,0x307868][(i*13+j*3)&3]);
   if(j===5&&abs(i)%2===0){
    hearth(x,y,5.94,1.93,1.93,.16,brass).rotation.z=.7854;
    hearth(x,y,6.06,1.57,1.57,.1,copper).rotation.z=.7854;
    hearth(x,y,6.16,.83,.83,.12,cream).rotation.z=.7854
   }
  }
  hearth(0,11.01,5.46,23.97,17.44,.29,0x241929);
  for(let j of [-1,1]){
   hearth(j*11.66,10.88,5.94,.48,17.12,.73,iron);
   hearth(j*15.36,25.72,6,3.2,4.35,2.46,wood);
   hearth(j*15.36,24,6,.67,2.1,1.72,brass);
   for(let p=0;p<2;p++){
    let log=cylY(cx+1.04*j,4+p*1.53,21.12+p*.84,1.03,15.72,j>0?dark:0x633329,12);
    log.rotation.z=pi*.5+.16*j
   }
   // Built-in window seats with panelled blanket drawers.
   const x=26.4*j;
   hearth(x,4.15,4.88,14.44,8.3,9.7,wood,true);
   for(let s of [-1,1]){
    hearth(x+s*3.38,4.19,9.81,6.44,6.67,.47,dark);hearth(x+s*3.38,4.19,10.12,5.84,5.91,.38,oak);
    hearth(x+s*3.38,5.14,10.59,3.1,.52,.67,brass)
   }
   rb(cx+x,9.24,19.25,14.24,2.18,9.64,j>0?0x9c3b2e:tile,.75);h.box(cx+x,9.24,19.25,14,2.18,9.61);
   hearth(x,13.78,1.73,14.43,11.35,2.45,wood,true);
   for(let n=-3;n<=3;n++)hearth(x+n*1.94,14.67,3,1.63,7.79,.39,oak);
   hearth(x,19.64,1.91,14.72,1.19,3.52,dark,true);
   h.shade(cx+x,.01,19,24,20,.62)
  }
  for(let j=-5;j<=5;j++){
   hearth(j*1.91,5.33,9.36,.22,6.15,.28,iron);
   if(abs(j)===5)orb(cx+j*1.91,8.57,23.36,.57,.57,.57,brass)
  }
  for(let y of [3.87,7.67])hearth(0,y,9.43,19.45,.39,.52,iron);
  h.box(cx,5.18,23.39,19.57,6,.67);
  for(let [y,w,d,H,k] of [[27.11,39,7.53,.61,dark],[28.13,40.39,8.53,1.41,wood],[29.04,41.25,9.11,.48,honey]])hearth(0,y,d/2,w,H,d,k,true);
  // A hammered copper sun in the panel over the mantel.
  hearth(0,39.62,4.91,36.92,19.81,.48,wood);hearth(0,39.52,5.31,32.01,16.56,.52,0x5a3025);
  for(let i=-7;i<=7;i++){
   let a=i*pi/15;beam([cx+6*sin(a),32+5.62*cos(a),19.86],[cx+14*sin(a),32+14.46*cos(a),19.86],.5,brass)
  }
  orb(cx,34.38,20.05,5.07,4.48,.75,0xd36d31);
  for(let j of [-1,1])vase(cx+16.78*j,29.33,19.73,2,6.42,tile);
  for(let i=0;i<4;i++)hearth(26.4,10.94+i*1.22,5.83,10.41-.67*i,1.16,5.32,[red,tile,cream,iron][i],true).rotation.y=i*.067;
  // Behind the grate a disk of punched red card has fallen from a scrapbook.
  const cog=new T.Group();
  for(let j=0;j<14;j++){
   let a=j*tau/14;
   cube(cog,1.64*sin(a),1.64*cos(a),0,.54,.62,.39,red).rotation.z=-a
  }
  for(let [r,z,col] of [[1.51,0,red],[1.31,.21,cream],[1.06,.27,red],[.41,.31,ink]])cyl(cog,0,0,z,r,.29,col,24).rotation.x=pi/2;
  for(let j=0;j<6;j++)ball(cog,.8*cos(tau*j/6),.8*sin(tau*j/6),.42,.15,brass);
  const gear=batch(cog);live.add(gear);
  // A real cupboard below the straight stair. Its low rear service panel
  // is missing, exposing a cardboard theatre fastened to the underside.
  for(let j of [-1,1]){
   for(let i=0;i<scale30.stairs;i++){
    let dz=84/scale30.stairs,z=-16-(i+.5)*dz,H=52/scale30.stairs*i-.91;
    if(H<1)continue;
    b(j*10.29,H/2,z,1.08,H,dz,wood,true);
    if(H>12)b(j*10.86,(H-.84)/2,z,.14,H-3.93,dz-.36,0xb37448)
   }
   b(j*10.96,.91,-63,.38,1.75,73,dark);
   b(j*8.15,23.79,-99.26,4.94,47.56,1.32,wood,true);
   b(j*5.54,4.76,-99.45,.48,9.55,1.94,dark,true);
   b(j*9.22,18,-100.11,1.68,36,.65,oak)
  }
  b(0,28.41,-99.26,11.48,38.34,1.31,wood,true);
  b(0,9.46,-99.66,11.51,.74,2,dark,true);
  b(0,26.28,-100.14,15.29,30.23,.64,dark);
  for(let j of [-1,1]){
   b(j*3.69,26.14,-100.54,7.21,29.33,.38,wood);
   for(let k=0;k<2;k++)b(j*3.69,18.71+k*14.87,-100.78,5.57,12.84,.21,oak);
   orb(j*1.36,25.75,-101.21,.53,.53,.62,brass)
  }
  h.shade(0,.084,-99.54,24,26,.61);
  b(0,7.28,-44,20,14.56,1.42,wood,true);
  b(0,10.6,-59,19.77,21.2,.74,ink,true);
  b(0,11.1,-59.56,18.71,16.8,.82,0x7f3a2d,true);
  b(0,11.4,-60.1,17.44,12.19,.48,0xd59b56,true);
  b(0,11.4,-60.37,16.84,11.56,.21,0x41252e);
  b(0,4.28,-60.94,18.62,.87,4.36,wood,true);
  for(let i of [-1,1]){
   b(i*9,11.64,-60.51,1.13,13.8,1.41,red);
   b(i*9,10.62,-61.25,1.21,1.2,.24,brass)
  }
  for(let i=-4;i<=4;i++)orb(i*1.83,18.36,-60.24,.47,.49,.51,glass);
  b(0,1.92,-60.56,18.52,3.84,2.63,0x352333,true);
  // A simple warm lamp pulls the eye into the gap at toy height.
  b(0,13.26,-98.42,1.54,2.71,.62,bronze);
  b(0,13.48,-97.14,.37,.37,2.64,dark);
  cylY(0,12.4,-96,.21,2.23,bronze,10);
  cylY(0,11.24,-96,.51,.83,red,16,1.77);
  cylY(0,10.81,-96,1.78,.23,brass,16);
  mesh(g,unit27(14,8),glass,0,9.96,-96).scale.set(1.35,1.27,1.35);
  lights.push([0,9.37,-96,15,13,.38,[1,.53,.19]]);
  h.shade(0,.08,-79,33,58,.67);
  const socket=-7.02;
  b(socket,1.94,-80.98,4.23,3.88,2.17,wood,true);
  cylY(socket,2.27,-82.12,1.78,.33,ink,16).rotation.x=pi/2;
  cylY(socket,2.27,-82.64,.27,1.15,brass,10).rotation.x=pi/2;
  // Extras painted on the card are static. Only the two silhouettes move.
  const last='lastHeat29',wheel='wheel29',fitted='axle29',ticket='Ticket for two',title='The last heat';
  let running=-55;
  const paperSky=tex(512,320,(c,W,H)=>{
   const rect=(x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(x,y,w,h)};
   const dot=(x,y,r,k)=>{c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=k;c.fill()};
   const g=c.createLinearGradient(0,0,0,260);
   g.addColorStop(0,'#242044');g.addColorStop(.4,'#8c4964');g.addColorStop(.88,'#f49a55');g.addColorStop(1,'#fde4a1');
   rect(0,0,W,H,g);dot(254,154,86,'#ffecaf');
   const rnd=seed8(1815);
   for(let i=0;i<65;i++)dot(rnd()*W,rnd()*126,.66+rnd()*1.73,'#fff0bf');
   for(let y=0;y<2;y++)for(let x=-10;x<566;){
    let w=14+rnd()*41,h=30+rnd()*34,l=186+y*30-h;
    rect(x,l,w,128,y?'#47334f':'#9e4a51');
    for(let i=0;i<3;i++)rect(x+5+i*8,l+8,4,8,rnd()>.54?'#ffca66':'#684158');x+=w+2
   }
   const d='#261d35';
   for(let x of [79,431]){
    rect(x-3,79,6,156,d);rect(x-27,79,54,22,d);
    for(let i=-2;i<=2;i++)dot(x+i*10,90,4,'#fff5ca')
   }
   rect(0,213,W,109,d);rect(0,228,W,3,'#c98265');
   for(let i=0;i<19;i++)rect(i*28,269,14,3,'#b07a68');
   for(let i=0;i<4;i++)for(let j=0;j<10;j++)if((i+j)%2)rect(425+9*i,230+9*j,9,9,'#fde7ad');
   // Clipped paper spectators in the same light as the old VHS.
   for(let [x,y,s] of [[115,154,1],[157,173,.66]]){
    dot(x,y,15*s,d);rect(x-8*s,y+8*s,16*s,31*s,d);
    dot(x,y+38*s,23*s,d);rect(x-21*s,y+36*s,42*s,35*s,d);
    if(s<1)dot(x-14*s,y-5*s,10*s,d);else rect(x-16,y-10,39,6,d)
   }
   for(let i=0;i<1800;i++)rect(rnd()*512,rnd()*320,rnd()*3,1,'#ffde9e19')
  });
  let skyboard=new T.MeshBasicMaterial({map:paperSky});
  const screen=mesh(live,new T.PlaneGeometry(16.52,11.13),skyboard,0,11.4,-60.51);screen.rotation.y=pi;
  const racers=[red,0x298a7d].map((c,i)=>{
   const q=new T.Group();
   cube(q,0,0,0,2.43,.53,.14,c);cube(q,.22,.4,0,1.18,.44,.13,c);
   cube(q,.23,.4,-.108,.89,.28,.12,ink);
   for(let s of [-1,1]){
    cyl(q,s*.76,-.24,-.18,.36,.15,ink,14).rotation.x=pi/2;
    cyl(q,s*.76,-.24,-.28,.19,.08,cream,14).rotation.x=pi/2
   }
   ball(q,-1.24,.079,-.22,.19,flat(0xffde86));
   let car=batch(q);live.add(car);return car
  });
  const lighting=mesh(live,unit27(12,8),new T.MeshBasicMaterial({color:0xffb246,transparent:true,opacity:.13,depthWrite:false,blending:T.AdditiveBlending}),0,11.2,-61);
  lighting.scale.set(9.32,7.12,.85);
  function scene29(dt,t,p){
   const ready=!!h.get(fitted),play=t-running;
   gear.visible=ready||!h.get(wheel);
   gear.position.set(ready?socket:cx+4.74,ready?2.27:4.13,ready?-82.68:22.89);
   gear.rotation.y=ready?pi:0;gear.rotation.z=ready?min(10,play)*2.4:.17;
   if(p.y>42||abs(p.x)>49||p.z> -28){lighting.visible=screen.visible=racers[0].visible=racers[1].visible=false;return}
   screen.visible=racers[0].visible=racers[1].visible=true
   let on=ready&&play<10;
   lighting.visible=on;
   let l=on?1+sin(t*19)*.05:ready?.72:.33;skyboard.color.setRGB(l,l*.96,l*.85);
   for(let i=0;i<2;i++){
    let car=racers[i];
    let a=clamp(play/3.9,0,1),b=clamp((play-4.18)/1.67,0,1),c=clamp((play-6.4)/2.93,0,1);
    let pos=i?.38*min(1,play/2.09):a*.847-.487*b;
    if(!ready)pos=0;
    car.position.set(6.32-12.18*mix(pos,1,c),i?6.84:8.38,-60.89);
    car.rotation.z=on&&i&&play>2.09&&play<5.58?.13*sin(t*18):0;
    car.scale.x=!i&&play>4.18&&play<6.04&&ready?-1:1
   }
  }
  h.tick(scene29);scene29(0,time,h.pos());
  h.action(cx+4.74,2.06,25.2,'Pull the cardboard wheel',()=>{
   gear.visible=false;h.set(wheel);sfx('button');
   h.say(ticket,'A little gear cut from a cereal box. In pencil on the back, “Admit two. Around the back of the stairs, under the little cupboard doors.”')
  },5.2,()=>!h.get(wheel));
  const show=()=>{
   if(!h.get(wheel))return h.say('A cardboard theatre','An axle sticks out of a pencil box. A scrap of red card is caught on the end. The torn corner is dusty with soot.');
   h.set(fitted);running=time;sfx('shop.winder');
   h.jump(-.61,.04,-85.14,pi);pitch=.235;lookTime=12;cameraStep(.01,true);
   h.toast('The last heat','Elsie in green. Flick in red.')
  };
  h.action(socket,1.83,-83.09,'Fit the wheel',show,5.63,()=>!h.get(fitted));
  h.action(socket,1.83,-83.09,'Replay the race',show,5.63,()=>h.get(fitted)&&time-running>9.55);
  // The track resolves into a handwritten message that physically drops
  // into the room. It can be retrieved on a later visit if the toy left early.
  const note29=new T.Group();
  cube(note29,0,0,0,4.12,.22,2.69,cream);
  for(let i=0;i<4;i++)cube(note29,.22*sin(i),.12,-.81+i*.39,2.72+.33*cos(i),.03,.11,ink);
  ball(note29,1.39,.174,.82,.362,red).scale.y=.41;
  let note=batch(note29);live.add(note);note.visible=false;
  const available=()=>h.get(fitted)&&time-running>=10.78&&!h.get(last);
  h.tick((dt,t,p)=>{
   let a=clamp((t-running-9.29)/1.48,0,1);
   note.visible=h.get(fitted)&&a>0&&!h.get(last);
   if(note.visible){
    note.position.set(sin(a*pi*2)*1.83,4.78-4.56*a*a,-62.3-a*5.36);
    note.rotation.set(.15*sin(a*pi*3),a*2.85,.28*sin(a*pi*4))
   }
  });
  h.action(0,1,-67.65,'Read the folded note',()=>{
   h.win(last,title,1050);
   h.say('In Dad’s handwriting','“I saw you turn back for her, Flick. I kept the camera running. Your secret’s safe with me.” Below it, two tiny tyre marks in red paint.')
  },5.16,available);
  h.task(last,title,()=>!h.get(wheel)?'A red cardboard cog fell through the grate in the family lounge.':!h.get(fitted)?'Look behind the stairs from the ground floor. Find the bare axle under the cupboard.':available()?'A note dropped out beneath the finish line.':'Watch what Flick does at the finish.',cx+4.74,2.1,25.2);
  h.tasks.at(-1).route=()=>!h.get(wheel)?h.world(cx+4.74,2.1,25.2):h.pos().z> -98&&(abs(h.pos().x)>10||h.pos().z> -57||h.pos().y>23)?h.world(0,1,-108):h.get(fitted)?h.world(0,1,-67.65):h.world(socket,1.83,-83.09);
  yield;
 }

 // Two pairs of muddy boots left beside the door.
 if(!sky34)for(let i=0;i<4;i++){
  const x=-32.8,z=107.03+i*4.26,c=i<2?0xa83d3e:heroColor,H=i<2?4.9:7.48;
  b(x,.62,z,7.71,1.24,3.69,dark,true);
  orb(x-1.61,1.28,z,2.56,1.84,1.91,c);
  cylY(x+1.34,H/2+.43,z,1.98,H,c,10,1.87);
  h.box(x+1.34,H/2+.28,z,3.97,H+.58,3.85);
  cylY(x+1.34,H+.16,z,2.11,.64,brass,10);
  cylY(x+1.34,H+.52,z,1.67,.21,black,10);
  for(let j=0;j<3;j++)b(x-1.62+.64*j,3.03,z,.28,.23,2.09,bone)
 }
 if(!sky34)h.shade(-32,.01,113,14,24,.62);
 }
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
    for(let side of [-1,1]){
     const [a,b]=blueprints28[h.role][(s>0?1:0)+(side>0?2:0)+(y?4:0)];
     edgeShadow(39*s,(93+a*.25)*side,64-a*.5,pi/2);edgeShadow(39*s,(37-a*.25)*side,48-a*.5,pi/2);
     edgeShadow((122+b*.25)*s,13*side,56-b*.5,0);edgeShadow((67-b*.25)*s,13*side,54-b*.5,0)
    }
    if(y&&!v36)edgeShadow(s*half,(backZ+levelZ)*.5,levelZ-backZ,pi/2)
   }
   for(let [x,base,z,a,width] of sunspots){
    if(base!==y)continue;
    ctx.save();ctx.translate(x,z);ctx.rotate(-a);ctx.transform(1,0,-.34,1,0,0);
    let grad=ctx.createLinearGradient(0,6,0,44);
    grad.addColorStop(0,'rgba(255,246,177,.12)');grad.addColorStop(.5,'rgba(255,247,187,.34)');grad.addColorStop(1,'rgba(255,239,171,.06)');
    ctx.fillStyle=grad;
    for(let side of [-1,1])for(let v of [11,24])ctx.fillRect(side>0?.61:-width/2,v,width/2-.64,11.78);
    ctx.restore()
   }
   if(y&&v36){ctx.clearRect(-34,-86,20,59);ctx.clearRect(-14,-86,32,20)}else if(y)ctx.clearRect(-half,backZ,half*2,levelZ-backZ);
   if(y&&v36){ctx.clearRect(-16,24.9,32,68.2);ctx.clearRect(-150,35,84,68)}
   if(y&&sky34)ctx.clearRect(-half-.1,32.9,2*half+.2,68.2);
   if(y&&h.role==='racer')ctx.clearRect(-19,39,38,50)
  });
  const patch=mesh(g,new T.PlaneGeometry(300,250),new T.MeshBasicMaterial({transparent:true,depthWrite:false,map}),0,y+.032,0);
  patch.rotation.x=-pi/2;print46(patch.material);
  yield
 }
 // LIGHTS26
 dayRoom25(live,windows,lights);
}

// Elsie Bell’s home. Coordinates run from the outer corner of each room
// toward its two inner doors. Each fixed bookcase faces the clear central aisle, whichever wall it rests against.
// World scale. The original house has 34–36 unit doorways and ~16 unit counters.
// Author household objects in actual centimetres. Never use the touch radius for a mesh.
