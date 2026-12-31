'use strict';
function* shellBell37(h){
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
 // A monolithic ground floor. The upstairs aperture is open from rim to rim.
 b(0,-1,0,302,2,252,honey,true);
 b(0,103,0,302,2,252,cream,true);

 // The public room is one continuous floor. The different boards near the
 // vehicle lift and pantry mark the boundary of the workshop and tile.
 floor(-150,-39,-125,-13,0,false,9);
 floor(-150,-39,-13,125,0,false,8);
 floor(-39,39,-125,-80,0,false,10);
 floor(-39,39,-80,125,0,false,8);
 floor(39,150,-125,125,0,false,10);
 floor(-150,-39,-125,-13,52,true,8);
 floor(-150,-39,-13,125,52,true,11);
 floor(-39,39,-125,-100,52);
 floor(-39,-36,-100,-34,52);
 floor(-14,39,-100,-34,52);
 floor(-39,39,-34,125,52);
 floor(39,150,-125,125,52,true,8);
 sheet(0,.052,76,24,65,0,13,true);
 sheet(-84,.062,2.5,12.22,67.43,pi/2,13,true);
 sheet(-79,52.073,0,14,60,pi/2,13,true);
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
      rect(u+f*(d+.48),18,1.59,.86,36,1.59,dark,true);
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
  for(let [y,z] of [[50,18],[50,98],[102,30],[102,91],[102,-112],[102,-21]]){
   b(0,y-1.28,z,75.6,2.53,3.87,stained29);
   b(0,y-2.66,z,75.6,.46,4.05,dark);
   for(let s of [-1,1]){
    for(let j=0;j<4;j++)b(s*(31.8+.74*j),y-3.45-1.14*j,z,11.51-1.48*j,1.2,3.1,stained29)
   }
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

   yield
  }
  // The workroom and the club each have a sliding barn door onto
  // the bicycle passage. The workshop door lines up beside the bike.
  const wallsX=(x,z0,z1,c=0,d=0,l=8,r=8)=>{
    facade(x,0,-pi*.5,y,l).join(z0,z1,false,c,d);
    facade(x,0, pi*.5,y,r).join(-z1,-z0,true,-c,d)
  };
  const wallsZ=(z,x0,x1,c=0,d=0,l=8,r=8)=>{
    facade(0,z,0,y,r).join(x0,x1,false,c,d);
    facade(0,z,pi,y,l).join(-x1,-x0,true,-c,d)
  };
  function sliding(z,x,hand,paint){
    const mid=x+hand*18.18;
    // A flush pull on the concealed side clears the door casing.
    // The raised pull and the hangers always face the room.
    const f=z===-77||z===-44.04?1:-1;
    b(x+hand*9.42,y+40.61,z+.36*f,36.8,.71,.58,brass);
    for(let j of [-8,8])b(x+hand*9.42+j,y+40.61,z-1.25*f,.79,.76,3.41,bronze);
    const firstLeafMesh=g.children.length;
    b(mid,y+17.91,z,17.94,35.46,.67,stained29);
    // A working slider overlaps its stop. The hall face needs low relief
    // to pass under the cheek of the casing without catching the knob.
    for(let u of [-1,1]){
      b(mid+u*8.3,y+17.91,z+.42*f,1.28,35.37,.22,stained29);
      b(mid+u*7.54,y+17.91,z-.395*f,.18,32.63,.11,brass);
      b(mid+u*7.11,y+17.91,z-.397*f,.29,32.63,.079,paint)
    }
    for(let t of [1.47,34.26]){
      b(mid,y+t,z-.395*f,15.5,.28,.104,brass);
      for(let u of [-1,1])b(mid+u*7.55,y+t,z-.453*f,.73,.73,.075,paint).rotation.z=pi*.25
    }
    for(let u of [-1,1]){
      b(mid+u*6.14,y+7.36,z-.387*f,.2,10.4,.088,paint);
      b(mid+u*6.14,y+26.15,z-.387*f,.2,13.33,.088,paint)
    }
    for(let t of [2.06,12.62,19.4,32.94])b(mid,y+t,z-.401*f,12.53,.14,.094,paint);
    b(mid,y+7.51,z-.394*f,5,5,.093,paint).rotation.z=pi*.25;
    b(mid,y+7.51,z-.465*f,4.19,4.19,.067,brass).rotation.z=pi*.25;
    b(mid,y+7.51,z-.524*f,3.1,3.1,.065,paint).rotation.z=pi*.25;
    for(let j=-3;j<=3;j++)
      b(mid+2.18*j,y+18,z+.39*f,2.11,35.13,.16,paint);
    for(let a of [1.51,17.98,34.71]){
      b(mid,y+a,z+.61*f,15.91,1.59,.47,stained29);
      for(let w of [-1,1])orb(mid+w*6.9,y+a,z+.93*f,.18,.18,.18,brass)
    }
    for(let w of [-1,1]){
      b(mid+w*5.4,y+37.24,z+.28*f,.72,6.4,.4,bronze);
      cylY(mid+w*5.4,y+40.61,z+.55*f,.81,.53,dark,16).rotation.x=pi*.5;
      cylY(mid+w*5.4,y+40.61,z+.87*f,.26,.18,brass,12).rotation.x=pi*.5
    }
    const edge=mid-hand*6;
    b(edge,y+17,z-.41*f,1.32,5.78,.24,brass);
    b(edge,y+17,z-.56*f,.84,4.54,.19,navy);
    b(edge,y+17,z+.93*f,1.31,6.4,.39,bronze);
    for(let w of [-1,1])b(edge,y+17+2.17*w,z+1.51*f,.47,.47,1.05,brass);
    b(edge,y+17,z+1.93*f,.51,4.73,.49,brass);
    b(mid,y+8.87,z+.67*f,7.1,7.1,.19,bone).rotation.z=pi/4;
    b(mid,y+8.87,z+.84*f,5.88,5.88,.19,paint).rotation.z=pi/4;
    const panel=new T.Group();
    for(const child of g.children.slice(firstLeafMesh)){
      panel.add(child);child.position.x-=mid;child.position.y-=y;child.position.z-=z
    }
    const leaf=batch(panel);leaf.position.set(mid,y,z);live.add(leaf);
    // Register the WHOLE travel in the spatial index, then contract it to
    // the true width. Raycasts and player collision share the live bounds.
    const edgeBox=h.box((x+mid)/2,y+17.916,z+.16*f,17.94+abs(mid-x),35.47,1.25);
    edgeBox.door39=true;
    const place=u=>{
      leaf.position.x=mix(x,mid,u);
      edgeBox.x=leaf.position.x+6000;
      edgeBox.x1=edgeBox.box.min.x=edgeBox.x-8.97;
      edgeBox.x2=edgeBox.box.max.x=edgeBox.x+8.97
    };
    place(1);
    (h.slides39??=[]).push({x,y,z,hand,f,place,leaf,edgeBox,u:1,motion:0,hold:0,snd:-1})
  }
  wallsX(-39,-124,-12,0,0,upper?4:0);
  wallsZ(-13,-149,-40,upper?-58:-116,16,upper?4:0);
  sliding(-16.12,upper?-58:-116,upper?-1:1,upper?0x9c3a31:0x237264);
  if(upper){
    // A shallow stair-side room for the bath and an offset front bedroom
    // close off the old gallery. The entire east side is a double studio.
    wallsX(-39,12,124,61,16,6);roomDoor30(-1,1,52,6,16);
    wallsZ(13,-149,-40,0,0,8,6);
    wallsZ(78,-38,38,3,16,8,6);
    sliding(75.03,3,1,0x426c68);
    wallsX(39,77,124,0,0,6,7);
    wallsZ(-13,89,149,0,0,5,8);wallsZ(13,83,149,0,0,8,7);
    wallsZ(-99,-12,36,0,0,8,3);
    wallsZ(-47,-12,36,13,16,3,8);
    sliding(-44.04,13,-1,0x276469);
    wallsX(-13,-100,-46,0,0,8,3);wallsX(37,-100,-46,0,0,3,5);
    for(let [x,z] of [[89,-13],[83,13],[39,78],[-39,78]]){
       b(x,76.7,z,3.08,49.4,3.16,stained29,true);
       for(let a of [53.89,99.72])b(x,a,z,3.57,3.41,3.62,dark)
    }
    // A row of open picture rails runs along the old pair of studios.
    for(let z of [-13,13]){
      const x1=z<0?89:83;
      b((x1-39)/2,99.69,z,x1+39,4.58,2.34,stained29);
      b((x1-39)/2,97.31,z,x1+39,.46,2.51,brass);
    }
    for(let i=0;i<6;i++){
      let x=31+i*8.12;
      for(let f of [-1,1])beam([x+f*3.7,96.92,13],[x,91.23,13],.091,brass);
      b(x,91.68,13,5.07,5,.17,[heroColor,0xc24742,brass][i%3]).rotation.z=pi/4;
      b(x,91.68,13.14,2,2,.16,bone).rotation.z=pi/4
    }
  }else{
    wallsZ(13,-149,-40,0,0,8,2);
    wallsX(-39,87,124,0,0,2);
    wallsX(39,-124,-79,0,0,3,1);
    wallsX(39,84,124,0,0,8,3);
    wallsZ(-13,40,149,94,27,1,8);
    wallsZ(13,40,149,94,27,8,3);
    // A timber screen separates the vestibule and breakfast alcove. Its
    // uninterrupted opening connects the kitchen to the foot of the stair.
    wallsZ(-80,-12,38,17,16,3,8);
    sliding(-77,17,-1,0x2d7871);
    wallsX(-13,-103,-79,0,0,8,3);
    for(let [x,z0,z1] of [[-39,13,87],[39,13,84],[39,-79,-13]]){
      b(x,47.05,(z0+z1)*.5,3.16,5.86,z1-z0,stained29);
      b(x,44,(z0+z1)*.5,3.32,.52,z1-z0,brass);
      for(let z of [z0,z1]){
        const d=z===z0?1:-1;
        b(x,22.41,z,3.16,44.78,3.16,stained29,true);
        b(x,5.11,z,4.55,10.1,4.55,0x924d37,true);b(x,10.27,z,4.8,1.05,4.8,dark);
        for(let i=0;i<4;i++)b(x,42.58-1*i,z+d*(5.61-1.12*i),3.02,1.11,9.1-1.49*i,stained29);
        for(let a of [11.2,40,41.41])b(x,a,z,3.45,.53,3.45,brass)
      }
    }
  }
  // End windows of the gallery. The front door and service hatch on the
  // lower storey never share wall segments with a window or its trim.
  const front=facade(0,125,pi,y,8),end=facade(0,-125,0,y,8),left=facade(-150,0,pi/2,y,8),right=facade(150,0,-pi/2,y,8);

  if(upper)end.windowAt(-39,39,0,39);
  else{
    // Garden Dutch door. A tall pane with its own muntins, a shelf for
    // hand tools, two catches and a separate waist-height latch.
    end.fill(-39,9);end.fill(31,39);end.fill(9,31,36,50);end.door(20);
    const plank=(u,y,d,w,l,k,c)=>end.rect(20+u,y,d,w,l,k,c);
    plank(0,17.87,0,21.96,35.93,1.76,dark);
    h.box(20,18,-125,22,36,1.76);
    for(let j=0;j<2;j++)plank(0,8.99+j*17.99,1.13,21.39,17.68,.69,heroColor);
    for(let s of [-1,1]){
      plank(s*4.74,8.77,1.51,8.74,13.12,.42,0x0f484a);
      plank(s*4.74,8.8,1.77,7.93,12.27,.27,0x257c70)
    }
    plank(0,26.67,1.44,17.83,14.24,.52,oak);
    plank(0,26.67,1.72,17.13,13.51,.21,flat(0xc7e6d6));
    for(let x of [-2.89,2.89])plank(x,26.67,1.91,.47,13.43,.34,bone);
    plank(0,26.67,1.96,17.13,.47,.38,bone);
    plank(0,17.97,2.56,21.48,.64,2.51,stained29);
    for(let t of [3,14,21,32])plank(-10.13,t,1.62,1.51,1.62,.33,bronze);
    plank(8.74,15.13,2.09,1.77,3.52,.27,bronze);orb(28.74,16.17,-122.23,.78,.71,.8,brass);
    sheet(19,.057,-116,21,10,0,13,true);
  }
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

 // A straight oak stringer hard up against the workshop wall.
 rail(-14,-100,-14,-34);rail(-36,-34,-14,-34);
 for(let x of [-36,-14])post(x,52,-34);
 b(-14,51,-67,1.54,2.51,66.28,stained29);b(-25,51,-34,22,2.47,1.56,stained29);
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
   b(x,y+.5*dy-.13,u+direction*(step/2-.206),width-.19,dy,.29,bone);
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

 flight(-25,0,-16,-1,22,84,52,scale30.stairs);
 h.shade(-25,.064,-54,41,116,.53);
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
     panel(u+k*23,clev*m,d-39.56,18,16,.51,night?glass:0x6591b0);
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
 function bellLantern30(z,Y,scale,N,drop=0){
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
   cylY(0,101.78-drop,z,3.12*scale,.55,rim,16);
   cylY(0,101.45-drop,z,2.84*scale,.24,gild,16);
   cylY(0,100.81-drop,z,2.56*scale,1.16,aged,16,1.02*scale);
   cylY(0,100.08-drop,z,1.07*scale,.44,gild,16);
   cylY(0,(100.08-drop+height)/2,z,.25*scale,100.08-drop-height+.18,rim,10);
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

 bellLantern30(64,39,.79,8,52);bellLantern30(1,92,.72,6);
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

 ficus(33,0,23,.84);
 yield;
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
   b(137+j*1.83,31,-10.85,1.802,14.51,.72,j===1?0xf2c266:tile);
   b(137+j*1.83,25,-10.35,1.801,.61,.3,cream)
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

 // Shift the little projection cupboard with the stairs, including its
 // interaction points and saved objectives. The hearth does not move.
 {
  const mini37=group(g,-25,0,0),actors37=group(live,-25,0,0);
  const fix37=(x,y,z,w,h,d,c,s)=>b(x-25,y,z,w,h,d,c,s);
  const pole37=(x,...p)=>cylY(x-25,...p);
  const gem37=(x,...p)=>orb(x-25,...p);
  // A real cupboard below the straight stair. Its low rear service panel
  // is missing, exposing a cardboard theatre fastened to the underside.
  for(let j of [-1,1]){
   for(let i=0;i<scale30.stairs;i++){
    let dz=84/scale30.stairs,z=-16-(i+.5)*dz,H=52/scale30.stairs*i-.91;
    if(H<1)continue;
    fix37(j*10.29,H/2,z,1.08,H,dz,wood,true);
    if(H>12)fix37(j*10.86,(H-.84)/2,z,.14,H-3.93,dz-.36,0xb37448)
   }
   fix37(j*10.96,.91,-63,.38,1.75,73,dark);
   fix37(j*8.15,23.79,-99.26,4.94,47.56,1.32,wood,true);
   fix37(j*5.54,4.76,-99.45,.48,9.55,1.94,dark,true);
   fix37(j*9.22,18,-100.11,1.68,36,.65,oak)
  }
  fix37(0,28.41,-99.26,11.48,38.34,1.31,wood,true);
  fix37(0,9.46,-99.66,11.51,.74,2,dark,true);
  fix37(0,26.28,-100.14,15.29,30.23,.64,dark);
  for(let j of [-1,1]){
   fix37(j*3.69,26.14,-100.54,7.21,29.33,.38,wood);
   for(let k=0;k<2;k++)fix37(j*3.69,18.71+k*14.87,-100.78,5.57,12.84,.21,oak);
   gem37(j*1.36,25.75,-101.21,.53,.53,.62,brass)
  }
  h.shade(-25,.084,-99.54,24,26,.61);
  fix37(0,7.28,-44,20,14.56,1.42,wood,true);
  fix37(0,10.6,-59,19.77,21.2,.74,ink,true);
  fix37(0,11.1,-59.56,18.71,16.8,.82,0x7f3a2d,true);
  fix37(0,11.4,-60.1,17.44,12.19,.48,0xd59b56,true);
  fix37(0,11.4,-60.37,16.84,11.56,.21,0x41252e);
  fix37(0,4.28,-60.94,18.62,.87,4.36,wood,true);
  for(let i of [-1,1]){
   fix37(i*9,11.64,-60.51,1.13,13.8,1.41,red);
   fix37(i*9,10.62,-61.25,1.21,1.2,.24,brass)
  }
  for(let i=-4;i<=4;i++)gem37(i*1.83,18.36,-60.24,.47,.49,.51,glass);
  fix37(0,1.92,-60.56,18.52,3.84,2.63,0x352333,true);
  // A simple warm lamp pulls the eye into the gap at toy height.
  fix37(0,13.26,-98.42,1.54,2.71,.62,bronze);
  fix37(0,13.48,-97.14,.37,.37,2.64,dark);
  pole37(0,12.4,-96,.21,2.23,bronze,10);
  pole37(0,11.24,-96,.51,.83,red,16,1.77);
  pole37(0,10.81,-96,1.78,.23,brass,16);
  mesh(mini37,unit27(14,8),glass,0,9.96,-96).scale.set(1.35,1.27,1.35);
  lights.push([-25,9.37,-96,15,13,.38,[1,.53,.19]]);
  h.shade(-25,.08,-79,33,58,.67);
  const socket=-7.02;
  fix37(socket,1.94,-80.98,4.23,3.88,2.17,wood,true);
  pole37(socket,2.27,-82.12,1.78,.33,ink,16).rotation.x=pi/2;
  pole37(socket,2.27,-82.64,.27,1.15,brass,10).rotation.x=pi/2;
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
  const screen=mesh(actors37,new T.PlaneGeometry(16.52,11.13),skyboard,0,11.4,-60.51);screen.rotation.y=pi;
  const racers=[red,0x298a7d].map((c,i)=>{
   const q=new T.Group();
   cube(q,0,0,0,2.43,.53,.14,c);cube(q,.22,.4,0,1.18,.44,.13,c);
   cube(q,.23,.4,-.108,.89,.28,.12,ink);
   for(let s of [-1,1]){
    cyl(q,s*.76,-.24,-.18,.36,.15,ink,14).rotation.x=pi/2;
    cyl(q,s*.76,-.24,-.28,.19,.08,cream,14).rotation.x=pi/2
   }
   ball(q,-1.24,.079,-.22,.19,flat(0xffde86));
   let car=batch(q);actors37.add(car);return car
  });
  const lighting=mesh(actors37,unit27(12,8),new T.MeshBasicMaterial({color:0xffb246,transparent:true,opacity:.13,depthWrite:false,blending:T.AdditiveBlending}),0,11.2,-61);
  lighting.scale.set(9.32,7.12,.85);
  function scene29(dt,t,p){
   const ready=!!h.get(fitted),play=t-running;
   gear.visible=ready||!h.get(wheel);
   gear.position.set(ready?socket-25:cx+4.74,ready?2.27:4.13,ready?-82.68:22.89);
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
   h.jump(-25.61,.04,-85.14,pi);pitch=.235;lookTime=12;cameraStep(.01,true);
   h.toast('The last heat','Elsie in green. Flick in red.')
  };
  h.action(socket-25,1.83,-83.09,'Fit the wheel',show,5.63,()=>!h.get(fitted));
  h.action(socket-25,1.83,-83.09,'Replay the race',show,5.63,()=>h.get(fitted)&&time-running>9.55);
  // The track resolves into a handwritten message that physically drops
  // into the room. It can be retrieved on a later visit if the toy left early.
  const note29=new T.Group();
  cube(note29,0,0,0,4.12,.22,2.69,cream);
  for(let i=0;i<4;i++)cube(note29,.22*sin(i),.12,-.81+i*.39,2.72+.33*cos(i),.03,.11,ink);
  ball(note29,1.39,.174,.82,.362,red).scale.y=.41;
  let note=batch(note29);actors37.add(note);note.visible=false;
  const available=()=>h.get(fitted)&&time-running>=10.78&&!h.get(last);
  h.tick((dt,t,p)=>{
   let a=clamp((t-running-9.29)/1.48,0,1);
   note.visible=h.get(fitted)&&a>0&&!h.get(last);
   if(note.visible){
    note.position.set(sin(a*pi*2)*1.83,4.78-4.56*a*a,-62.3-a*5.36);
    note.rotation.set(.15*sin(a*pi*3),a*2.85,.28*sin(a*pi*4))
   }
  });
  h.action(-25,1,-67.65,'Read the folded note',()=>{
   h.win(last,title,1050);
   h.say('In Dad’s handwriting','“I saw you turn back for her, Flick. I kept the camera running. Your secret’s safe with me.” Below it, two tiny tyre marks in red paint.')
  },5.16,available);
  h.task(last,title,()=>!h.get(wheel)?'A red cardboard cog fell through the grate in the family lounge.':!h.get(fitted)?'Look behind the stairs from the ground floor. Find the bare axle under the cupboard.':available()?'A note dropped out beneath the finish line.':'Watch what Flick does at the finish.',cx+4.74,2.1,25.2);
  h.tasks.at(-1).route=()=>!h.get(wheel)?h.world(cx+4.74,2.1,25.2):h.pos().z> -98&&(abs(h.pos().x+25)>10||h.pos().z> -57||h.pos().y>23)?h.world(-25,1,-108):h.get(fitted)?h.world(-25,1,-67.65):h.world(socket-25,1.83,-83.09);
  yield;
 }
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

 // Machines from three generations on the stair wall. A backlit square
 // above the stair marks the final turn toward the map desk.
 {
   const speed37=tex(768,256,(c)=>{
     for(let i=0;i<3;i++){
       c.save();c.translate(i*256,0);
       const rect=(x,y,w,l,k)=>{c.fillStyle=k;c.fillRect(x,y,w,l)};
       const dot=(x,y,r,k)=>{c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=k;c.fill()};
       const dark='#22243a',gold='#fdb650',white='#ffeacf',body=['#ce4e3e','#187568','#f1b646'][i];
       rect(0,0,256,256,white);rect(14,14,228,192,['#23384b','#eb8f4a','#277e75'][i]);
       dot(167,85,54,i===1?'#ffface':'#eb8656');
       for(let j=0;j<=7;j++)rect(14+28*j,169-(j*53%80),29,36+j*53%80,'#13142548');
       for(let k=0;k<17;k++)for(let j=0;j<2;j++)rect(18+k*13,23+j*13,13,13,(k+j)&1?white:dark);
       rect(36,137,183,38,body);
       rect(78-10*i,105,58+20*i,37,body);
       rect(86-10*i,112,42+20*i,23,dark);
       rect(117,110,6,29,body);
       rect(200,145,17,9,white);rect(32,164,191,6,white);
       for(let x of [70,184]){
         dot(x,175,24,dark);dot(x,175,14,white);dot(x,175,9,body)
       }
       dot(123,153,14,white);
       c.fillStyle=dark;c.font='bold 19px sans-serif';c.textAlign='center';c.fillText(1+i*3,123,160);
       c.font='bold 16px sans-serif';c.fillText(['BELL   /   01','BELL   /   04','BELL   /   07'][i],128,233);c.restore()
     }
   });
   const raceInk=new T.MeshLambertMaterial({map:speed37});
   for(let i=0;i<3;i++){
     const [y,z]=[[38.7,-31],[73.1,-65],[85.3,-86]][i];
     const model=new T.PlaneGeometry(12.58,12.58),uv=model.attributes.uv;
     for(let j=0;j<4;j++)uv.setX(j,(i+.008+.984*uv.getX(j))/3);
     b(-37.44,y,z,.87,14,14,stained29);b(-36.97,y,z,.23,13.18,13.18,brass);
     mesh(g,model,raceInk,-36.79,y,z).rotation.y=pi/2
   }
   for(let j=0;j<3;j++){
     const z=-52-j*17;
     b(-14.2,76.7,z,.47,12.74,4.51,dark);
     b(-14.62,76.7,z,.71,10.63,3.63,glass);
     for(let v of [-5.21,-3.71,3.71,5.21])b(-15,76.7+v,z,.31,.39,3.7,brass)
   }
 }
 // In the old back porch, the garage rags have a wash of their own.
 {
   const ring=(x,y,z,r,t,k)=>{
      const o=cylY(x,y,z,r,t,k,28);o.rotation.x=pi*.5;return o
   };
   const spin=group(live,-6.05,6.32,-92.65);
   for(let i=0;i<2;i++){
     const x=-6.05+i*9.94,K=i?0xfff4d8:0x3faba1;
     b(x,7.19,-87.34,9.88,14.32,9.91,K,true);
     b(x,14.47,-87.34,9.91,.4,10.11,bone,true);
     b(x,12.52,-92.41,9.47,2.52,.25,navy);
     b(x+2.46,12.51,-92.62,3.91,1.37,.39,K);
     b(x+2.46,12.76,-92.87,3.21,.23,.16,dark);
     for(let a of [-3.61,-1.69]){
        ring(x+a,12.49,-92.61,.78,.48,white);
        b(x+a,12.81,-92.89,.15,.47,.13,heroColor)
     }
     ring(x,6.32,-92.49,4.09,.39,navy);
     ring(x,6.32,-92.74,3.84,.44,bone);
     ring(x,6.32,-93.03,3.33,.31,0x72979d);
     ring(x,6.32,-93.18,3.12,.21,0x29374d);
     if(!i){
       for(let j=0;j<5;j++){
         let a=j*tau/5;
         let o=mesh(spin,orbGeo,[heroColor,0xdb3e3b,bone,brass,0x5c91bd][j],sin(a)*1.78,cos(a)*1.78,-.77);
         o.scale.set(1.43,1.03,.16);o.rotation.z=-a
       }
     }
     b(x+1.35,7.91,-93.69,1.61,.26,.13,white).rotation.z=-.54;
     b(x+1.84,7.09,-93.71,.64,.22,.12,white).rotation.z=-.54;
     b(x,.84,-92.38,9.62,.72,.22,navy)
   }
   for(let j=0;j<3;j++)b(3.9,15.29+j*1.13,-87.43,7.24,1.14,6.31,[0xce6951,bone,heroColor][j]).rotation.y=.043*j;
   for(let x of [-7.78,-4.36]){
     cylY(x,16.52,-87.27,1.27,3.73,x<-5?brass:heroColor,16);
     cylY(x,18.56,-87.27,1.04,.61,bone,16);
     cylY(x,16.37,-87.27,1.31,1.51,bone,16)
   }
   h.shade(-1,.093,-87,26.4,17,.51);
   let turning=0;
   h.action(-6.05,1,-95.3,'Start the spin cycle',()=>{
     turning=4.9;sfx('shop.winder');h.toast('Hold on, Flick!','One red sock in a load of whites.')
   },5,()=>turning<=0);
   h.tick((dt)=>{
     if(turning<=0)return;
     spin.rotation.z+=dt*Math.min(7.3,turning*2.9,(5.1-turning)*7.1);
     turning-=dt;
     if(turning<=0)sfx('shop.winder')
   });
   // Slatted shoe storage, coat pegs and a canvas cap.
   b(33.21,7.2,-98,7,1.23,26,stained29,true);
   for(let z of [-110,-86])b(33.21,3.46,z,6.87,6.94,1.13,dark,true);
   for(let x of [31,33.2,35.4])b(x,1.61,-98,1.91,.54,23.05,honey);
   b(37,26,-98,1.56,3.62,29,stained29);
   for(let z of [-108,-101,-94,-87]){
     b(35.26,26,z,2.13,.51,.51,brass);orb(34.17,26,z,.77,.77,.77,bronze)
   }
   orb(34.71,25,-101,2.14,3.36,2.99,0xbc433e);
   orb(34,22.51,-101,2.39,2.15,3.12,0xda4e40).scale.y=.51;
   sheet(17,.067,-94,13.26,19,0,13,true)
 }
 yield;
 // The tiled shower is set against the stair well. The chisel-cut
 // pattern on the slate border echoes the Dutch door's small panes.
 {
   const tile=tex(512,512,(c,w,H)=>{
     c.fillStyle='#d5bab0';c.fillRect(0,0,w,H);
     for(let i=0;i<16;i++)for(let j=0;j<16;j++){
       c.fillStyle=(i*j)%3?'#f2eacb':'#fcf6d9';c.fillRect(i*32+1,j*32+1,30,30);
       c.save();c.translate(i*32,j*32);c.rotate(pi/4);c.fillStyle='#337474';c.fillRect(-5,-5,10,10);c.restore()
     }
   });
   mesh(g,new T.PlaneGeometry(47.58,49.6),new T.MeshLambertMaterial({map:tile}),12,52.094,-73).rotation.x=-pi/2;
   b(-2.23,52.33,-88.17,18.83,.61,18.6,white,true);
   b(-2.23,52.68,-88.17,17.15,.13,16.96,0xc9d6cf);
   cylY(-2.23,52.78,-88.17,1.08,.17,navy,16);
   for(let i=-2;i<=2;i++)b(-2.23+i*.31,52.86,-88.17,.16,.09,1.58,brass);
   for(let x of [-10.87,6.41])for(let z of [-96.62,-79.73])
     b(x,70.12,z,.64,35.91,.64,brass);
   for(let y of [52.61,87.71]){
     b(6.4,y,-88.14,.78,.97,17.46,bronze);
     b(-2.22,y,-79.73,17.63,.96,.78,bronze)
   }
   b(6.42,68.15,-88.2,.28,30,16.72,0x84bcb7,true);
   for(let z of [-95,-92.31,-89.62,-86.93,-84.24,-81.55])b(6.57,68.15,z,.17,29.26,.26,0x9cc9bd);
   b(6.42,83.03,-88.23,.48,.83,16.63,white);
   // Pressure valve, riser, overhead shower and two soap bottles.
   cylY(-2.26,75.58,-96.91,.31,16.02,brass);
   beam([-2.26,83.58,-96.91],[-2.26,83.58,-92.63],.53,brass);
   cylY(-2.26,82.99,-92.63,1.83,1.32,bronze,20,.63);
   cylY(-2.26,82.27,-92.63,1.67,.24,bone,20);
   for(let x of [-4.8,.26]){
     cylY(x,67.61,-96.49,1.07,1.86,brass,12).rotation.x=pi/2;
     b(x,67.61,-95.44,2.91,.57,.53,white)
   }
   b(-2.26,67.61,-96.77,4.98,.48,.48,brass);
   b(-9.87,73.4,-89,3.18,.54,7.77,bronze);
   for(let i=0;i<2;i++){
      cylY(-9.61,75.35,-90.6+i*3.02,.88,3.47,i?0xb03e3f:heroColor,14);
      cylY(-9.61,77.38,-90.6+i*3.02,.56,.71,bone)
   }
   // Washbasin to the left, ceramic WC opposite, linen rail by the entry.
   b(-7.05,59.17,-61.33,8.78,14.15,19.72,heroColor,true);
   b(-6.94,66.71,-61.33,9.64,.97,20.28,white,true);
   for(let z of [-65.84,-56.82]){
     b(-2.36,59.89,z,.48,11.17,8.58,0x348682);
     orb(-1.91,61.33,z+Math.sign(-61.33-z)*2.91,.48,.48,.48,brass)
   }
   orb(-6.48,67.11,-61.33,3.72,1.19,5.37,white);
   orb(-6.48,67.41,-61.33,3.19,1,4.74,0x99c2ba);
   for(let a of [-2.84,1.32,2.31]){
     const slant=b(-10.35,78.21+a*.3,-61.33+a,.24,9.5,.64,white);slant.rotation.x=-.37
   }
   cylY(-10.39,69.33,-61.33,.31,4.41,brass);
   b(-9.02,71.43,-61.33,2.91,.62,.62,brass);
   for(let i=0;i<2;i++)
     cylY(-11.04+i*.37,78.21,-61.33,8.26-i*.86,.49,i?0xc2e1dd:brass,28).rotation.z=pi/2;
   cylY(23.37,55.02,-90.72,3.07,5.83,white,22,2.06);
   orb(23.37,57.73,-90.32,3.84,2.43,5.23,white);
   h.box(23.37,55.91,-90.32,7.66,7.45,10.53);
   orb(23.37,59.74,-90.01,3.93,.59,4.95,heroColor);
   orb(23.37,60.22,-90.01,3.86,.46,4.84,white);
   b(23.37,61.16,-95.52,8.22,9.35,3.6,white,true);
   b(23.37,65.96,-95.52,8.68,.71,3.99,cream);
   cylY(25.51,66.37,-95.51,.59,.25,brass);
   for(let z of [-72,-55])b(34.26,73,z,3.12,.61,.61,bronze);
   b(32.71,73,-63.5,.51,.51,17.3,brass);
   for(let i=0;i<2;i++){
     let z=-67.26+i*7.6;
     b(32.71,67.81,z,.81,11.61,6.95,i?heroColor:0xd2695b);
     for(let y of [62.68,63.31])b(32.2,y,z,.24,.31,6.95,bone)
   }
   sheet(9,52.158,-65,12.6,19,0,13,true);
   h.shade(-6.92,52.139,-61,17,29,.42);h.shade(23.37,52.139,-91,14,19,.47)
 }
 yield;
 // A narrow bedroom carved out of the old verandah. The Bells made
 // the quilt from the two cars' old pennants, seam by seam.
 {
   const wine=0x9f393d,green=0x256865,sand=0xffd283,linen=0xffeccb;
   const quilt=tex(512,512,(ctx,w,H)=>{
     const fabric=['#b53542','#efad47','#136960','#28394e'];
     for(let j=0;j<8;j++)for(let i=0;i<8;i++){
       ctx.save();
       ctx.translate(i*64+32,j*64+32);
       ctx.fillStyle=((i+j)%2?'#fff5da':'#fbe4b8');ctx.fillRect(-32,-32,64,64);
       ctx.rotate(pi/2*((i%2)*2+(j%2)));
       ctx.fillStyle=fabric[(j*3+i+Math.floor(i/2))%4];ctx.beginPath();ctx.moveTo(-32,-32);ctx.lineTo(32,32);ctx.lineTo(-32,32);ctx.fill();
       ctx.setLineDash([3,3]);ctx.strokeStyle='#64381e6e';ctx.lineWidth=1.6;ctx.strokeRect(-29,-29,58,58);ctx.restore()
     }
     for(let i=0;i<3;i++){
       ctx.strokeStyle=['#0e534f','#efad47','#fff5da'][i];ctx.lineWidth=8-2*i;
       const k=4+i*6;ctx.strokeRect(k,k,512-2*k,512-2*k)
     }
   });
   for(let x of [4.38,35.28])for(let z of [90.87,113.13]){
     let ht=x>10?17:9.36;
     b(x,52+ht/2,z,1.46,ht,1.57,stained29,true);
     b(x,52+ht,z,1.78,.58,1.81,brass)
   }
   b(35.41,61.92,102,1.31,12.68,22.15,dark,true);
   for(let j=-3;j<=3;j++)b(34.73,65.19,102+2.94*j,.41,5.33,2.41,honey);
   b(34.72,68.44,102,1.87,.91,22.68,stained29);
   b(19.87,56.57,102,32.29,2.66,23.59,stained29,true);
   b(19.16,59.31,102,31.11,3.77,22.86,linen,true);
   b(15.33,60.37,102,23.9,2.18,23.76,green,true);
   b(15.33,60.42,102,23.94,.34,23.83,brass);
   mesh(g,new T.PlaneGeometry(23.81,23.69),new T.MeshLambertMaterial({map:quilt}),15.35,61.51,102).rotation.x=-pi/2;
   for(let z of [96.42,107.58])orb(30.89,61.63,z,3.52,1.61,5.37,linen);
   b(25.95,61.67,102,2.17,.78,23.91,linen);
   h.shade(20,52.089,102,48,34,.53);
   for(let z of [84.82,119.01]){
     b(31.62,56.48,z,8.84,8.83,7.98,stained29,true);
     b(31.62,61.01,z,9.28,.78,8.61,honey,true);
     for(let a of [54.98,58.69]){
       b(27.03,a,z,.54,3.31,7.28,oak);
       orb(26.55,a,z,.58,.49,.51,brass)
     }
   }
   cylY(31.61,61.79,84.82,2.14,.87,brass,14);
   cylY(31.61,65.71,84.82,.37,7.69,bronze,12);
   cylY(31.61,69.72,84.82,3.43,5.22,glass,16,2.29);
   cylY(31.61,67.29,84.82,3.53,.44,brass,16);
   cylY(31.61,72.32,84.82,2.37,.39,brass,16);
   for(let i=0;i<3;i++)b(31.43,61.79+i*.74,118.74,5.15,.77,3.9,[wine,bone,navy][i]).rotation.y=i*.12;
   sheet(-9,52.11,101,16.37,34,0,13,true);
   // Tall inlaid armoire and the old leather camera bag on its stool.
   b(-31.48,69.91,110.5,10.82,35.82,22.89,dark,true);
   b(-31.48,88.12,110.5,11.68,1.38,23.83,honey,true);
   for(let z of [105,116]){
     b(-25.78,70.41,z,1.03,32.16,10.67,stained29);
     for(let a of [61.47,78.81]){
       b(-25.17,a,z,.31,11.63,8.19,honey);
       b(-24.95,a,z,.21,10.89,7.53,oak)
     }
     orb(-24.74,70.13,z+Math.sign(110.5-z)*3.9,.71,.68,.73,brass)
   }
   h.shade(-31,52.09,110,25,31,.45);
   for(let x of [-32.51,-26.94])for(let z of [85.12,91.91])b(x,55.56,z,1.01,7.09,.97,dark,true);
   b(-29.76,59.54,88.54,8.64,1.61,10.16,stained29,true);
   b(-29.76,62.82,88.54,4.72,5.06,7.84,0x9b4a2b,true);
   for(let z of [86.36,90.72]){
     b(-29.76,63.23,z,5.18,4.56,.64,dark);
     b(-27.03,63.41,z,.39,1.49,1.05,brass)
   }
   b(-29.76,65.39,88.54,5.11,.71,8.01,oak);
   for(let z of [87.23,89.85])b(-29.76,66.09,z,.72,1.31,.56,bronze);
   b(-29.76,66.76,88.54,.84,.55,3.16,dark);
   b(-24.16,52.14,87.51,2.52,.19,3.93,linen).rotation.y=-.18;
   b(-24.53,52.25,88.57,.81,.08,.78,wine);
   h.action(-23.52,53,87.41,'Turn over the receipt',()=>{
     h.say('Photo counter · Store copy','One roll of film. Double prints. On the back, in Elsie’s pencil, “Dad, why did you order two sets if the race was cancelled?”')
   },4.23)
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
   edgeShadow(-39,-68,108,pi/2);
   edgeShadow(-94,13,108,0);
   if(y){
     edgeShadow(-39,69,108,pi/2);edgeShadow(13,-99,48,0);
     edgeShadow(37,-73,51,pi/2);edgeShadow(-13,-73,51,pi/2);
     edgeShadow(39,101,46,pi/2)
   }
   if(!night)for(let [x,base,z,a,width] of sunspots){
    if(base!==y)continue;
    ctx.save();ctx.translate(x,z);ctx.rotate(-a);ctx.transform(1,0,-.34,1,0,0);
    let grad=ctx.createLinearGradient(0,6,0,44);
    grad.addColorStop(0,'rgba(255,246,177,.12)');grad.addColorStop(.5,'rgba(255,247,187,.34)');grad.addColorStop(1,'rgba(255,239,171,.06)');
    ctx.fillStyle=grad;
    for(let side of [-1,1])for(let v of [11,24])ctx.fillRect(side>0?.61:-width/2,v,width/2-.64,11.78);
    ctx.restore()
   }
   if(y)ctx.clearRect(-36,-100,22,66);
  });
  const patch=mesh(g,new T.PlaneGeometry(300,250),new T.MeshBasicMaterial({transparent:true,depthWrite:false,map}),0,y+.032,0);
  patch.rotation.x=-pi/2;
  yield
 }
 // LIGHTS26
 dayRoom25(live,windows,lights);
}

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
    if(ori==='inner'&&[1,2,3,5].includes(i))return;
    if(ori==='end'&&(i===0||i===4||i===5))return;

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
    b(x,a/2,depth(-3.99),w-1,a-.21,1.01,walnut);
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
    props30(84,14.71,14,.562,({c,rod})=>{
    for(let j of sides)rod(84,14.97,11,84+j*2.13,14.97,17,.14,brass);
    c(84,15.04,11,.47,.43,brass);rod(86,14.91,20,91,14.91,19,.27,poppy)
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
   b(28,(y-1.42)*.5,z,2.05,y-1.42,11.7,oak,true);b(7,(y-1.42)*.5,z,1.81,y-1.42,11.7,oak,true);
   b(18.5,y-.83,z,25,1.66,12.85,honey,true);
   b(18.5,y-.46,z+5.64,25.16,1.04,1.67,teal);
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
  stool(96,81,8,green);pad(71,82,34);plant(14,0,99,6.63,honey,true);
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
  table(84,14.3,26,16,14.64,walnut);lamp(92,14.64,11,aqua);art(83,14.71,15,11,9,17,'floor');cup(74,14.64,17,gold);
  stool(86,28,7.81,orchid);books(20,0,28,5);books(11,0,34,3);plant(13,0,77,4.35,mint);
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
  b(92,34.9,19,27,1.92,18,honey,true);b(92,1.03,19,24.86,2,17,honey,true);
  rod(79.5,30.71,19,104.5,30.71,19,.52,brass);
  for(let j=0;j<6;j++){
   let x=82+j*3.9;
   b(x,19.54,20,3.87,18.58+3*sin(j*4),11,pick(),true,1.16);
   rod(x,25,19,x,31,19,.23,steel)
  }
  b(92,5,11.7,9.32,6.32,.43,black);
  spot(92,3,15,'Slip behind the coats',()=>h.jump(103,52.12,31,pi),4.2);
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
  framed(109,23,30,24,25,11,'inner');framed(19,24,2.56,18,15,18);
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
  shade(16,101,27,17);
  b(16,4.1,101,19.9,8.2,8.22,oak,true,.24);
  b(16,8.06,101,19.96,.46,8.44,walnut);
  b(16,8.35,101,19.12,.2,7.55,cocoa);
  for(let j=0;j<6;j++){
   const x=8.4+j*3.03,H=cm(102)+2.24*sin(j*2),k=[mint,red,linen,plum,teal,honey][j];
   c(x,(H+8.42)*.5,101,1.42,H-8.42,k,16);col(x,(H+8.4)*.5,101,2.61,H-8.4,2.53);
   c(x,H+.08,101,.56,.3,oak,12);c(x,H+.24,101,.35,.034,cocoa,12);
   c(x,11.73,101,1.48,.77,cream,16);c(x,11.74,101,1.5,.16,walnut,16);
   b(x-.44,(H+8.42)*.5,99.66,.18,H-8.42,.1,linen)
  }
  // Fitted fabric cupboard. Its missing backing lines up with Elsie's wardrobe shortcut.
  const sx=47;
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
  spot(sx,1.01,103,'Crawl behind the quilts',()=>h.jump(-58,54.17,107,0),4.1);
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
// No. 26  /  The Sunday Run. All episode flags belong to this address.
