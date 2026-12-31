'use strict';
function courtLayout27(role){
 return {tea:[2,1,3,0,5,6,4,7],train:[1,0,2,3,6,7,4,5],clock:[3,2,1,0,4,6,7,5],bakery:[0,2,3,1,7,5,6,4],nursery:[1,3,0,2,6,4,5,7]}[role]
}
function* courtRooms26(h){
 const [name,theme,base,tint,pop]=family26[h.role],species=Object.keys(family26).indexOf(h.role),
  ink=0x1b2942,choco=0x69393b,oak=0xa95d35,caramel=0xdf914f,cream=0xffedc4,white=0xfffaf1,
  rose=0xf37e87,gold=0xffbc32,skyBlue=0x83d7e7,red=0xe74739,leaf=0x3d865c,mint=0x73c976,
  brass=0xc47535,nightBlue=0x2c3560,light=flat(0xffde7c),palette=[tint,pop,skyBlue,rose,base,gold],
  names=['Rose','Whistle','Tock','Crumbs','Sprout'],who=names[species],
  shows=['Tea at midnight','Night express','The lost hour','Sugar moon','The last kite'],show=shows[species],
  index=courtLayout27(h.role),rand=seed8(7200+species*19),pm=[-1,1],
  pick=(a,b,c,d,e)=>[a,b,c,d,e][species],
  labels=[pick('Rose kitchen','Galley','Copper kitchen','Cake kitchen','Citrus kitchen'),
    pick('Tea salon','Station lounge','Fireside','Sugar lounge','Lagoon room'),
    pick('Banquet room','Dining car','Supper club','Tasting room','Family table'),
    pick('Rose garden','Orangery','Night garden','Berry garden','Orchid house'),
    pick('Canopy bedroom','Sleeper car','Moon bedroom','Gingerbread den','Camp Cloud'),
    pick('Music room','Dispatch room','Orrery library','Recipe library','Map room'),theme+' studio',
    pick('Puppet theatre','Rail museum','Midnight tower','Biscuit stage','Wind gallery')],
  holder=pick('piano','telegraph','orrery','recipe','map'),
  venue=labels[7].toLowerCase(),host=labels[1].toLowerCase(),garden=labels[3].toLowerCase(),
  signet=pick('rose','ticket','cog','cookie','kite'),
  paper=pick(0xfff0da,0xd3e4e4,0xfad9a5,0xffcebe,0x96ecdb),
  trim=pick(0xa24842,0x0e3954,0x513950,0xb65836,0x186567),
  glaze=pick(0xffb4c5,0x7cb9c7,0xd68b37,0xf49562,0x51bbac);
 const globe=new T.SphereGeometry(1,16,11),seg=new T.SphereGeometry(1,11,7);
 const actNames=['rose petal','wheel','pendulum','sugar star','piece of silk'],part=actNames[species];
 let rooms=[],inPlay=[],seen=h.get('cast')||0;
 for(let id=0;id<8;id++){
  const i=index.indexOf(id),sx=i%2?1:-1,sz=i%4<2?-1:1,f=i<4?0:52;
  h.room(i,labels[id]);
  const g=h.g,anim=h.live,X=x=>sx*(39+x),Z=z=>sz*(13+z),p=(x,y,z)=>[X(x),f+y,Z(z)],
   b=(x,y,z,w,H,d,c,s=false)=>h.b(...p(x,y,z),w,H,d,c,s),
   C=(x,y,z,r,H,c,n=12,top=r)=>cyl(g,...p(x,y,z),r,H,c,max(n,r>4?32:r>2?24:r>1?18:12),top),
   O=(x,y,z,w,H,d,c,dense=false)=>{let m=mesh(g,dense||max(w,H,d)>1.6?globe:seg,c,...p(x,y,z));m.scale.set(w,H,d);return m},
   wire=(x,y,z,a,u,v,r,c)=>rod12(g,p(x,y,z),p(a,u,v),r,c),
   shade=(x,y,z,w,d,a=.56)=>h.shade(...p(x,y+.08,z),w,d,a),
   act=(x,y,z,t,cb,avail=()=>true,r=5.1)=>h.action(...p(x,y,z),t,cb,r,avail),
   goal=(k,t,s,x,y,z,test)=>h.task(k,t,s,...p(x,y,z),test),
   pad=(x,z,l=37)=>h.pad(...p(x,.14,z),l),
   hit=(x,y,z,k,c,cb)=>h.breakable(...p(x,y,z),k,c,cb);
  rooms[id]={p,i};
  // One fresh print run per address, including textiles, family photos and playbills.
  if(!rooms.print){
   const map=tex(1024,768,c=>{
    const color=n=>typeof n==='string'?n:'#'+n.toString(16).padStart(6,'0'),
      fill=(x,y,w,h,t)=>{c.fillStyle=color(t);c.fillRect(x,y,w,h)},
      dot=(x,y,r,t)=>{c.fillStyle=color(t);c.beginPath();c.arc(x,y,r,0,tau);c.fill()},
      poly=(points,t)=>{c.fillStyle=color(t);c.beginPath();for(let j=0;j<points.length;j+=2)c.lineTo(points[j],points[j+1]);c.closePath();c.fill()},
      flower=(x,y,r,n,t)=>{for(let j=0;j<n;j++)dot(x+.62*r*cos(j*tau/n),y+.62*r*sin(j*tau/n),.46*r,t);dot(x,y,.45*r,gold)};
    function badge(x,y,r){
     c.save();c.translate(x,y);c.scale(r,r);
     if(!species){
      flower(0,0,.96,6,rose);dot(0,0,.59,base);flower(0,0,.46,4,paper)
     }else if(species===1){
      fill(-.74,-.85,1.48,1.46,paper);fill(-.56,-.67,1.12,.6,trim);fill(-.05,-.65,.1,.65,gold);
      for(let s of [-1,1]){dot(.42*s,.27,.18,red);fill(.44*s-.09,.6,.21,.31,gold)}
     }else if(species===2){
      for(let i=0;i<12;i++){fill(-.13,-1,.26,.48,gold);c.rotate(pi/6)}
      dot(0,0,.8,gold);dot(0,0,.65,cream);fill(-.075,-.51,.15,.58,ink);fill(0,-.06,.41,.13,ink)
     }else if(species===3){
      poly([-.73,.01,.73,.01,.49,.91,-.49,.91],gold);dot(0,-.29,.48,paper);
      for(let s of [-1,1])dot(.48*s,-.1,.36,paper);dot(0,-.74,.22,red)
     }else{
      poly([0,-1,-.78,-.24,0,.85,.78,-.24],paper);
      poly([0,-1,0,-.24,.78,-.24],gold);poly([0,.85,0,-.24,-.78,-.24],pop)
     }c.restore()
    }
    for(let i=0;i<12;i++){
     c.save();c.translate(i%4*256,(i>>2)*256);c.beginPath();c.rect(0,0,256,256);c.clip();
     const bg=[base,trim,pop,leaf,glaze,base,pop,trim,base,trim,skyBlue,base][i];
     fill(0,0,256,256,bg);
     if(i<8){
      if(species===0||species===3){
       for(let u=0;u<8;u++)for(let v=0;v<8;v++){
        if((u+v)%2===0)fill(u*32,v*32,32,32,'#ffebdf30');
        else if(!species)flower(u*32+16,v*32+16,3.5,5,rose)
       }
      }else if(species===1){
       for(let j=0;j<256;j+=16){
        fill(j,0,2,256,'#e2c39128');fill(0,j,256,2,'#28224126')
       }
       for(let j=0;j<256;j+=9)for(let x of [22,217]){
        fill(x,j,17,3,brass);fill(x+2,j,2,9,paper);fill(x+13,j,2,9,paper)
       }
      }else if(species===2){
       for(let j=0;j<48;j++)dot(15+(j*73)%222,13+(j*31)%220,j%2?1.7:1,gold);
       for(let j=0;j<12;j++)dot(128+88*sin(j*pi/6),128+88*cos(j*pi/6),5,cream)
      }else{
       for(let j=0;j<17;j++){
        let y=j*15;poly([0,y+1,128,y+14,256,y,256,y+5,128,y+20,0,y+6],'#ceffe133')
       }
      }
      fill(0,0,256,4,trim);fill(0,252,256,4,trim);fill(0,0,4,256,trim);fill(252,0,4,256,trim);
      c.strokeStyle=color(paper);c.lineWidth=2;c.setLineDash([6,3]);c.strokeRect(10,10,236,236);
      for(let x of [38,218])for(let y of [34,222]){dot(x,y,17,trim);badge(x,y,13)}
      if(i===5||i===3){dot(128,128,56,trim);badge(128,128,43)}
      for(let n=0;n<256;n+=3)fill(0,n,256,1,'#fff5c90c')
     }else if(i===8){
      dot(128,126,102,cream);dot(128,126,94,trim);badge(128,125,78)
     }else if(i===11){
      for(let j=0;j<8;j++)fill(14,14+30*j,228,25,j%2?ink:trim);
      for(let j=0;j<8;j++)for(let k=0;k<6;k++)fill(29+34*k,22+30*j,12+(k+j*3)%9,6,k<4?cream:j%3?gold:rose)
     }else{
      dot(184,62,32,gold);poly([0,125,69,64,128,139,174,92,256,139,256,256,0,256],glaze);
      poly([0,153,86,122,162,153,256,132,256,256,0,256],leaf);
      if(i===9){
       for(let j of [-1,1]){
        let x=128+j*48;
        dot(x,216,59,j>0?pop:tint);
        for(let q of [-1,1])dot(x+31*q,96,17,j>0?caramel:rose);
        dot(x,123,44,j>0?caramel:rose);dot(x,140,18,cream);dot(x,134,7,ink);
        for(let s of [-1,1])dot(x+s*15,117,5,ink)
       }
       badge(128,204,26)
      }else{for(let x of [32,90,142,193,238])flower(x,177+x%45,16,5,white);badge(82,70,53)}
     }
     c.restore()
    }
   });
   rooms.print=new T.MeshLambertMaterial({map,side:T.DoubleSide})
  }
  function art(x,y,z,w,d,tile,flat=false){
   const quad=new T.PlaneGeometry(w,d),u=quad.attributes.uv;
   for(let n=0;n<u.count;n++){
    const U=tile%4+(u.getX(n)*.976+.012),V=(tile>>2)+.988-u.getY(n)*.976;
    u.setXY(n,U/4,1-V/3)
   }
   const print=mesh(g,quad,rooms.print,...p(x,y,z));
   if(flat)print.rotation.x=-pi/2;else if(sz>0)print.rotation.y=pi;
   return print
  }
  const wallArt=(...a)=>art(...a),carpetArt=(x,z,w,d,i)=>{
   art(x,.056,z,w,d,i,true);
   if(species===0||species===4)for(let k of pm)for(let j=0;j<19;j++)b(x+(j-9)*(w-2)/18,.035,z+k*(d*.5+.56),1.07,.046,1.3,paper)
  };

  function carpet(x,z,w,d,c=base){
   carpetArt(x,z,w,d,id)
  }
  function table(x,z,w,d,y,col=caramel){
   shade(x,0,z,w*1.34,d*1.34);
   for(let a of pm)for(let t of pm){let u=x+a*(w/2-2.05),v=z+t*(d/2-2.05);
    if(!(id===7&&d<20)&&species!==1){
     C(u,.5*y-.6,v,species===4?1.2:.95,y-1.2,trim,12,species===2?.89:1.42);
     C(u,1.35,v,1.25,2.7,brass);C(u,y-2.74,v,1.57,1.09,glaze);shade(u,0,v,6.38,6.38);
     h.box(...p(u,(y-1)*.5,v),2.17,y-1,2.17); continue
    }
    b(u,y*.5-.5,v,2.33,y-1,2.33,oak,true);b(u,1.47,v,2.54,2.88,2.54,brass);shade(u,0,v,6.38,6.38)
   }
   b(x,y-1.76,z,w-1.9,1.83,d-1.9,choco);b(x,y-.83,z,w,1.66,d,col,true);
   b(x,y-.31,z,w+.25,.24,d+.25,paper)
  }
  function book(x,y,z,w,d,c,a=0){
   b(x,y+1,z,w,1.94,d,c,true);
   b(x,y+1,z,w+.082,1.33,d-.53,cream);b(x,y+1,z-d*.5,w-.22,1.85,.22,c);
   for(let s of pm)b(x+s*(w*.5-1),y+1,z-d*.5-.16,.37,1.89,.13,gold)
  }
  function stack(x,z,n){
   shade(x,0,z,20,15);for(let j=0;j<n;j++)book(x+sin(j)*1.3,1.98*j,z+cos(j),13,9,palette[(j+id)%6])
  }
  function plant(x,y,z,r,c=pop){
   shade(x,y,z,3.3*r,3.3*r);C(x,y+r,z,.72*r,r*2,c,12,r);C(x,y+1.86*r,z,r*1.09,.48*r,c);
   C(x,y+2.11*r,z,.86*r,.1*r,choco);
   h.box(...p(x,y+r,z),1.71*r,2.05*r,1.71*r);
   for(let j=0;j<8;j++){
    const a=j*2.4,t=sin(a),u=cos(a),end=r*(3+rand()*2.42);
    wire(x,y+2*r,z,x+t*r,y+end,z+u*r,.069*r,leaf);
    let m=O(x+t*r*1.29,y+end,z+u*r*1.29,.5*r,.227*r,1.07*r,j%2?mint:leaf);
    m.rotation.set(-.56,atan2(sx*t,sz*u),0,'YXZ');
    if(j===3||j===7){
     let fx=x+t*r,fz=z+u*r,fy=y+end+.35*r;
     if(species===1||species===3){
      O(fx,fy-.39*r,fz,.43*r,.48*r,.44*r,species===1?0xff9e21:red);
      O(fx-.13*r,fy-.25*r,fz-.35*r,.115*r,.125*r,.1*r,cream);
      O(fx,fy+.12*r,fz,.3*r,.15*r,.31*r,leaf)
     }else{
      for(let n=0;n<5;n++)O(fx+.37*r*cos(n*tau/5),fy+.37*r*sin(n*tau/5),fz,.29*r,.28*r,.22*r,species===2?0xe0c4ff:species===0?rose:cream);
      O(fx,fy,fz-.18*r,.26*r,.26*r,.25*r,gold)
     }
    }
   }
  }
  function poster(x,y,z,r,c){
   z=110.54;b(x,y,z,r+1,r*1.23+1,.65,choco);
   b(x,y,z-.361,r,r*1.23,.12,cream);b(x,y,z-.437,r*.85,r*1.08,.11,c);
   wallArt(x,y,z-.55,r*.82,r*1.02,8+id%3)
  }
  function chair(x,z,a,c){
   table(x,z,10,10,8,c);
   b(x+a*4.42,13.82,z,1.22,11.78,9.48,c,true);
   b(x+a*4.42,20,z,1.4,1.34,10.29,caramel);
   b(x+a*3.72,15,z,.18,4,6,paper)
  }
  function shelf(x,z,w,levels){
   // All shelving is anchored to the outside wall and opens into the room.
   z=105.72;
   let high=levels*8+1;
   b(x,high*.5,z+4.47,w-.21,high,.87,trim,true);
   b(x,high+.31,z,w+1,.61,9.6,trim,true);
   for(let s of pm)b(x+s*(w*.5-.5),high/2,z-4.51,.88,high,.52,trim);
   b(x,high*.5,z+4.15,w,high,.74,choco,true);
   for(let a of pm)b(x+a*(w*.5-.5),high*.5,z,1,high,9,oak,true);
   for(let j=0;j<=levels;j++){
    let y=j*8;
    b(x,y+.5,z,w+.24,1,9,caramel,true);b(x,y+.48,z-4.51,w+.33,.29,.26,cream);
    if(j===levels)break;
    for(let i=2.1;i<w-2.2;i+=2.45){
     if(i>w*.64&&!(j%2))break;
     let H=3.2+rand()*3.32,c=palette[~~(rand()*6)];
     b(x-w/2+i+.21,y+1+H/2,z,2.28,H,6,c);
     b(x-w/2+i+.21,y+1+H*.75,z-3,2,.6,.2,cream);
     if(i%3>1)b(x-w/2+i+.21,y+1+H*.2,z-3,2,.27,.28,gold)
    }
    if(!(j%2))O(x+w*.337,y+3.32,z,2.32,2.32,2.32,pop,true)
   }
   shade(x,0,z,w+12,15)
  }
  function mug(x,y,z,c,r=2){
   C(x,y+1.2*r,z,r,r*2.4,c,16,r*1.08);C(x,y+r*2.41,z,r*.9,r*.06,choco);
   mesh(g,new T.TorusGeometry(.61*r,.19*r,5,12),c,...p(x+r*1.08,y+r*1.19,z));
   C(x,y+r*.63,z,r*1.05,.18*r,gold)
  }
  function puppet(x,y,z,c,w=1){
   let a=group(anim,...p(x,y,z));a.scale.setScalar(w);a.rotation.y=sz===1?pi:0;
   let q=new T.Group(),egg=(x,y,z,u,v,r,col)=>{let m=mesh(q,globe,col,x,y,z);m.scale.set(u,v,r)};
   egg(0,1.4,0,1.13,1.5,.79,c);egg(0,2.87,0,1.52,1.34,1.22,c);
   for(let s of pm){
    egg(s*.96,3.91,0,.53,.65,.38,c);egg(s*.96,3.94,.24,.3,.38,.19,rose);
    egg(s*.6,3.13,1.03,.17,.226,.12,ink);egg(s*.64,3.19,1.13,.054,.054,.05,white);
    egg(s*.74,.42,.37,.56,.43,.69,cream);egg(s*1.19,1.64,.12,.42,.76,.41,c)
   }
   egg(0,2.6,1.06,.64,.47,.27,cream);egg(0,2.76,1.33,.24,.16,.13,ink);
   cyl(q,0,2.04,0,1.16,.36,pop,16);
   if(species===0){
    for(let k of pm)egg(.84+k*.33,3.96,.55,.38,.31,.2,pop);egg(.84,3.98,.79,.22,.23,.15,gold)
   }else if(species===1){
    cyl(q,0,4.2,0,1.24,.65,base,18,1.45);egg(0,3.96,.94,.96,.12,.55,ink);egg(0,4.25,1.35,.29,.26,.09,gold)
   }else if(species===2){
    mesh(q,new T.TorusGeometry(.414,.073,5,16),gold,.62,3.13,1.23);
    cyl(q,0,4.53,0,.91,1.06,ink,18);cyl(q,0,4.12,0,1.36,.14,ink,18);cyl(q,0,4.25,0,.918,.21,gold,18)
   }else if(species===3){
    cyl(q,0,4.19,0,1.09,.74,cream,18);
    for(let k=-1;k<=1;k++)egg(k*.82,4.7-.25*abs(k),0,.75,.74,.72,white)
   }else{
    for(let k of pm)egg(k*1.43,2.95,.12,.39,.68,.56,base);
    mesh(q,new T.TorusGeometry(1.52,.147,6,21,pi),pop,0,2.97,0)
   }
   a.add(batch(q));shade(x,y,z,5*w,4*w);
   h.tick((d,t,pos)=>{a.rotation.z=sin(3*t+x)*.048;a.rotation.y=atan2(pos.x-X(x),pos.z-Z(z))});
   return a
  }
  function trunk(x,z,w,c){
   b(x,4,z,w,8,12,c,true);b(x,8,z,w+.83,1.77,12.37,oak,true);
   for(let s of pm){
    b(x+w*.349*s,4,z,1.61,8.2,12.22,choco);
    b(x+w*.349*s,8,z,1.68,1.91,12.52,brass)
   }
   b(x,6,z-6.18,3.25,3.3,.59,gold);b(x,6,z-6.54,.58,1.41,.25,ink)
  }
  // The paper players can be discovered in any order. One clue changes after each find.
  function cast(j,x,y,z){
   let flag=1<<j,hero=puppet(x,y,z,[rose,skyBlue,tint][j],.88);
   hero.visible=!(seen&flag);
   act(x,y+1,z,'Recruit '+['Dot','Blue','Pip'][j],()=>{
     seen|=flag;h.set('cast',seen);hero.visible=false;for(let cb of inPlay)cb();
     let n=(seen&1)+((seen>>1)&1)+((seen>>2)&1);
     spark(L17(...p(x,y,z)),17,gold,5);if(n===3)h.win('company','The cast is back',460);else h.toast('An actor joins you',n+' of 3 have their parts.')
   },()=>!(seen&flag))
  }
  function door(x,z,dest){
   z=110.14;
   const c=base;
   b(x,3.58,z,7,7.16,.61,c);b(x,3.35,z-.39,5.74,6.72,.31,ink);
   for(let i=0;i<3;i++)b(x,5.21+i*.49,z-.66,5.7,.19,.39,brass);
   for(let i=0;i<4;i++)O(x+(i-1.5)*1.6,.2,z-1-i*.62,.4,.095,.3,cream);
   act(x,1.42,z-1.2,'Follow the crumbs',()=>{let r=rooms[dest];h.jump(...r.p(11,.25,98),r.i%4<2?pi:0)})
  }
  function flowerHead(x,y,z,r,c){wire(x,.3*y,z,x,y,z,.15,leaf);for(let i=0;i<5;i++)O(x+r*.6*sin(i*tau/5),y+r*.6*cos(i*tau/5),z,.47*r,.47*r,.25*r,c);O(x,y,z+.36*r,.39*r,.39*r,.23*r,gold)}
  // Each kitchen has a working appliance or project of its own, with a separate reward.
  const familyGoal=(title,hint,x,y,z,route=null)=>{
   goal('craft27',title,hint,x,y,z);
   if(route)h.tasks.at(-1).route=route
  };
  const crafting=()=>!h.get('craft27'),craftWin=title=>h.win('craft27',title,575);
  const atLocal=(x,y,z)=>L17(...p(x,y,z));
  function token(x,y,z,col,cup=false){
   let obj=group(anim,...p(x,y,z));
   cyl(obj,0,.11,0,cup?1.9:2.14,.26,gold,20);
   cyl(obj,0,.32,0,1.79,.24,col,20);
   if(cup){cyl(obj,0,1.49,0,1.17,2.13,paper,14,1.34);cyl(obj,0,2.61,0,1.2,.1,col,14)}
   return obj
  }
  if(!id){
   if(species===0){
    // One sound cue per pressure band. The needle and lit catch are the signal, no colour guessing.
    table(88,33,20,19,9,trim);pad(72,34,29);
    O(88,16.16,35,6.91,7,6.74,pop,true);C(88,23,35,4.17,1.24,cream);C(88,24.51,35,1.21,2,gold);
    h.box(...p(88,15.42,35),10.47,12.73,10.34);
    wire(92,14.62,35,99,21,35,1.74,pop);C(99,21,35,2,1.24,cream);
    mesh(g,new T.TorusGeometry(4,.77,6,22),gold,...p(80.9,17,35));
    C(88,17,28.46,4.3,.69,brass).rotation.x=pi/2;C(88,17,27.93,3.82,.48,ink).rotation.x=pi/2;
    b(88,19.92,27.48,1.93,1.25,.62,mint);let indicator=group(anim,...p(88,17,27.1));
    cube(indicator,0,1.61,0,.42,3.5,.31,light);
    b(88,3.1,22.5,10,6.2,3.81,trim,true);b(88,3.36,20.42,7.23,4.1,.47,gold);
    let success=0,last=-10,steam=group(anim,...p(99,22,35));
    for(let j=0;j<4;j++){let m=mesh(steam,seg,cream,sin(j),1.76*j,sin(j));m.scale.setScalar(.92+.27*j)}
    h.tick((dt,t)=>{indicator.rotation.z=crafting()?1.16*sin(1.76*t):0;steam.visible=t-last<1.8;steam.position.y=22+max(0,min(5,t-last))*2.39});
    act(88,1.5,18.2,'Release steam',()=>{
      if(time-last<.76)return;
      if(abs(indicator.rotation.z)>.39)return h.toast('Let the needle settle','Press while it points straight up.');
      last=time;if(++success>=3)craftWin('Cloud kettle');else h.toast(success+' / 3 whistles','The next puff is building.')
    },crafting);
    familyGoal('Cloud kettle','Watch the copper dial and vent the kettle when the needle points up. Get three puffs.',88,1,18)
   }else if(species===1){
    // A trolley on rails. Follow its sequence to set the breakfast service moving.
    for(let x of [84,91]){
     b(x,.115,39,.37,.23,39,brass);
     for(let j=0;j<12;j++)b(x+(x<87?1.8:-1.8),.068,21+3.23*j,5.57,.13,1.2,trim)
    }
    const c=group(anim,...p(87.5,0,26)),tray=new T.Group();
    for(let u of [-1,1])for(let s of [-1,1]){cyl(tray,u*3.5,1.12,s*3.59,1.08,.71,ink,16).rotation.z=pi/2;cube(tray,u*3.5,4.82,s*3.59,.59,6.6,.6,gold)}
    for(let y of [2.53,8.24])cube(tray,0,y,0,8.72,.56,11,base);
    cyl(tray,0,9,0,3.35,.71,paper,22);mesh(tray,globe,brass,0,9.22,0).scale.set(3.19,2.92,3.19);mesh(tray,seg,cream,0,12.38,0).scale.setScalar(.68);
    c.add(batch(tray));
    const next=()=>h.get('stop27');
    for(let j=0;j<3;j++){
     let z=26+j*13;
     token(78,0,z,palette[j]);act(78,1,z,['Send the trolley','Check breakfast','Ring for service'][j],()=>{
       h.set('stop27',j+1);if(j===2)craftWin('Breakfast express');else h.toast('Table '+(j+1)+' served','Catch the next stop.')
     },()=>crafting()&&next()===j)
    }
    h.tick((dt,t)=>{const z=crafting()?26+13*next():39+13*cos(t);c.position.z+=(Z(z)-c.position.z)*min(1,dt*4)});
    familyGoal('Breakfast express','Follow the little railway through three breakfast stops. Stand beside the trolley at each stop.',78,1,26,()=>atLocal(78,1,26+13*min(2,next())))
   }else if(species===2){
    // Three brass cylinders produce a spinning clock when the blocked weights are freed.
    const gears=group(anim,...p(87,19,35));
    b(87,9.42,36,2,18.7,2.25,trim,true);b(87,1.34,36,11,2.74,6.74,trim,true);
    cyl(gears,0,0,0,6,2,gold,24).rotation.x=pi/2;
    for(let j=0;j<10;j++){let a=j*pi/5;cube(gears,7*sin(a),7*cos(a),0,1.76,3,1.9,brass).rotation.z=-a}
    for(let j of pm)cyl(gears,0,0,j*1.06,4.81,.32,trim,24).rotation.x=pi/2;
    cube(gears,0,2,0,.7,4.31,3.2,cream);cube(gears,1.61,0,0,3.66,.71,3.21,cream);
    h.tick((dt,t)=>gears.rotation.z=crafting()?.33*h.get('blocked27'):t*1.2);
    for(let j=0;j<3;j++){
     const z=20+15*j,y=3.1+j*3.3;
     C(74,.71,z,2.43,1.42,brass);C(74,y/2,z,1.44,y,trim);C(74,y-.43,z,2.08,.86,gold);h.box(...p(74,y*.5,z),3.6,y,3.6);
     hit(74,y,z,'can',gold,()=>{if(!crafting())return;let progress=h.get('blocked27');
      if(progress===j){h.set('blocked27',progress+1);if(j===2)craftWin('Clockwise');else h.toast('Unwound!','Shoot the next weight up.')}
      else if(progress<j)h.toast('Still jammed','Free the lowest weight first. The weights pop back up.')
     })
    }
    familyGoal('Clockwise','Shoot the brass tins by the big cog from lowest to highest to restart the kitchen timer.',74,4,20,()=>atLocal(74,4+3.3*h.get('blocked27'),20+15*h.get('blocked27')))
   }else if(species===3){
    // A standing mixer and a finishing station on opposite sides of the kitchen.
    b(88,1.51,31,17,3,19,glaze,true);b(94,12,31,5,22,13,glaze,true);
    b(87,23,31,17,6,12,red,true);O(79,23,31,3.2,3.06,6,red,true);O(95.5,23,31,3.2,3,6,red,true);
    C(84,6.59,31,3.24,7.2,cream,24,6.61);C(84,10.25,31,6.12,.64,caramel);
    h.box(...p(84,6.64,31),9.76,7.53,9.74);
    C(84,16,31,.43,11,ink);let w=group(anim,...p(84,12.98,31)),mixed=()=>h.get('batter27');
    for(let j=0;j<3;j++){let ring=mesh(w,new T.TorusGeometry(3,.21,5,22),paper);ring.rotation.y=j*pi/3}
    h.tick((d,t)=>{if(mixed()===1)w.rotation.y=7*t});
    token(88,0,17,red);
    act(88,1,17,'Start the mixer',()=>{h.set('batter27',1);h.toast('Ready to bake','Bring the batter to the copper oven.')},()=>crafting()&&!mixed());
    act(39,1.7,87,'Bake a biscuit',()=>{h.set('batter27',2);h.toast('Fresh batch','Quick, frost it on the kitchen island!')},()=>crafting()&&mixed()===1);
    let cookie=group(anim,...p(39,14.36,54));cyl(cookie,0,0,0,3,.46,caramel,22);cyl(cookie,0,.31,0,2.54,.33,rose,22);cookie.visible=!crafting();
    act(39,15,54,'Pipe the icing',()=>{cookie.visible=true;craftWin('First batch')},()=>crafting()&&mixed()===2);
    familyGoal('First batch','Switch on the floor mixer, fire up the oven, then frost your biscuit on the island.',88,1,17,()=>mixed()===2?atLocal(39,15,54):mixed()===1?atLocal(39,1,87):atLocal(88,1,17))
   }else{
    C(90,4,33,4.43,8,pop,20,6);h.box(...p(90,4,33),9.24,8.24,9.24);
    C(90,14.67,33,1.44,15,oak,12,.81);
    for(let j=0;j<5;j++){let x=90+7*cos(j*2.4),z=33+7*sin(j*2.4),y=21+2.1*j;
     wire(90,14,33,x,y,z,.71,oak);O(x,y,z,6,5.15,5.92,j%2?mint:leaf,true);
     for(let k of pm)O(x+4.82*k,y-2.5,z,1.17,1.29,1.17,gold)}
    let fruits=[[71,23],[95,48],[15,35],[51,77],[28,64]];
    fruits.forEach(([x,z],j)=>{
     let a=group(anim,...p(x,1.53,z));mesh(a,globe,gold).scale.set(1.42,1.27,1.33);
     mesh(a,seg,leaf,0,1.29,0).scale.set(1,.34,.42);
     h.tick((d,t,u)=>{
      let mask=h.get('citrus27');
      if(mask&1<<j){a.visible=false;return}
      a.position.y=1.53+.17*sin(4*t+j);
      if(a.position.distanceToSquared(u)<8){
       mask|=1<<j;h.set('citrus27',mask);a.visible=false;
       if(mask===31)craftWin('Orchard sweep');else h.toast('One more lemon!',mask.toString(2).split('1').length-1+' / 5 in the basket.')
      }
     })
    });
    familyGoal('Orchard sweep','Five lemons rolled away from the potted tree. Collect them off the kitchen floor.',73,2,24)
   }
  }
  // A trail of family post. Letters unlock in order and survive saves mid-hunt.
  const pages=[[1,47,8,56],[2,55,.08,57],[5,56,8,74],[4,20,12,74]],
    mailTitle=pick('The rose invitation','One-way ticket','A minute missing','Grandma’s recipe','A trail of seeds'),
    mailHint=['Start on the coffee table in '+labels[1]+'.','Look under the longest table in '+labels[2]+'.',
      'Try the bench by the '+holder+' in '+labels[5]+'.','Check beside the lamp in '+labels[4]+'.'],
    line=pick(['Someone reserved a seat.','A thorn caught the tablecloth.','A tune in the folds.','Midnight tea for two.'],
    ['Last train at sunset.','Carriage six. No passengers.','An unsigned telegram.','A ticket home for Whistle!'],
    ['The clock struck thirteen.','A lost hand points north.','A date in the stars.','Tock stole a minute to dream.'],
    ['A smudge of syrup.','Add a pinch of stardust.','Turn the page upside down.','The secret is candied ginger!'],
    ['Follow the wind.','An orchard on the horizon.','A map on the back.','The seeds came from home.']);
  const page=()=>min(3,h.get('page27'));
  if(id===1){
    goal('post27',mailTitle,()=>mailHint[page()],47,9,56);
    h.tasks.at(-1).route=()=>{let [j,x,y,z]=pages[page()];return L17(...rooms[j].p(x,y+1,z))}
  }
  pages.forEach(([j,x,y,z],k)=>{
    if(j!==id)return;
    let env=group(anim,...p(x,y,z));
    cube(env,0,.17,0,5.6,.32,3.31,paper);
    for(let dir of pm)cube(env,dir*1.19,.35,.53,3,.12,.22,trim).rotation.y=-dir*.63;
    cyl(env,0,.59,0,.83,.42,pop,15);cyl(env,0,.83,0,.53,.1,gold,16);
    const active=()=>!h.get('post27')&&page()===k;
    h.tick(()=>env.visible=active());
    act(x,y+1,z,'Open letter '+(k+1),()=>{
     h.set('page27',k+1);env.visible=false;
     if(k===3){h.win('post27',mailTitle,710);h.toast(mailTitle,line[k])}
     else h.toast(line[k],mailHint[k+1])
    },active)
  });
  // A time trial across two floors. The crumb tunnel provides a fast route for every loadout.
  const courier=pick('Tea in bed','Sleeper service','Midnight alarm','Warm delivery','Breakfast in camp'),
    within=()=>h.delivery27>time,needed=()=>!h.get('express27');
  if(id===0){
    let tray=token(30,.09,77,pop,true);h.tick(()=>tray.visible=needed()&&!within());
    act(30,1,77,'Take breakfast',()=>{
     h.delivery27=time+34;h.toast('34 seconds','Get to the saucer beside the bed. Follow the crumbs!')
    },()=>needed()&&!within());
    goal('express27',courier,()=>within()?'Reach the saucer in '+labels[4]+' in '+Math.ceil(h.delivery27-time)+' seconds.':'Carry breakfast upstairs before it cools. A tiny tunnel near the kitchen counter could help.',30,1,77);
    h.tasks.at(-1).route=()=>within()?L17(...rooms[4].p(28,1,56)):atLocal(30,1,77);
    h.tick(()=>{if(h.delivery27&&!within()){h.delivery27=0;h.toast('Gone cold','A fresh cup awaits you in '+labels[0]+'.')}})
  }
  if(id===4){
    let saucer=token(28,.09,56,glaze,true);
    h.tick(()=>{saucer.children.forEach((a,k)=>a.visible=k<2||!needed());saucer.scale.setScalar(within()?1.25+.13*sin(6*time):1)});
    act(28,1,56,'Serve breakfast',()=>{h.delivery27=0;h.win('express27',courier,525)},()=>needed()&&within())
  }
  // Build the household furniture around two broad, perpendicular paths to the hall.
  if(id===0){
   carpet(52,58,53,34);
   for(let i=0;i<5;i++){
    let x=53+(i-2)*14;
    b(x,8.46,108.52,13.87,16.94,4.99,base,true);b(x,16.5,108.01,14,.99,3.72,cream,true);
    if(i===0||i===4){
     b(x,33,106,14,17,8,trim,true);b(x,33,101.77,12.6,15.8,.66,paper);
     b(x,33,101.35,10.9,14,.26,base);O(x+4,28,100.84,.62,.62,.62,gold)
    }
    b(x,8,99,13.87,16,14,base,true);b(x,8,91.87,12.1,13.82,.37,tint);
    b(x,8,91.59,10.47,12.08,.32,base);b(x,14,91.07,6,.58,1.02,brass);
    b(x,16.5,99,14,1,14.86,cream,true)
   }
   // Refrigerator with magnets, oven, copper hob and stack of plates
   b(10,19,78,16,38,19,glaze,true);for(let y of [11.26,30.28]){
    b(10,y,68.2,15.99,y>20?15:22,.99,white);
    b(4,y,67.39,1.04,8,1.26,trim)
   }
   for(let j=0;j<6;j++)b(8+j%3*3.2,23+Math.floor(j/3)*5+sin(j),67.44,1.7,2,.61,palette[j%6]).rotation.z=.4*sin(j);
   wallArt(11,13,67.59,9,9,8+species%3);
   b(39,8,91.22,12,12,1.59,ink);b(39,8,90.33,10,8,.37,nightBlue);b(39,12,89.98,11,.75,1.11,brass);
   for(let s of pm)for(let t of pm)C(39+s*3.18,17.13,99+t*3.15,2.72,.28,ink);
   C(39,19.11,99,5,3.55,pop,14);C(39,21,99,5.18,.77,white);C(39,21.72,99,1.12,.87,ink);
   for(let j=0;j<6;j++)C(80,17.22+j*.51,99,4.36,.45,j%2?tint:cream);
   mug(60,17,98,pop);mug(69,17,101,base);
   table(52,55,34,17,14);b(52,14.07,55,12,.13,17.1,base);
   C(52,14.93,55,5,1.67,cream,18,6.4);
   for(let j=0;j<6;j++){
    let x=52+3.77*sin(j*tau/6),z=55+3.77*cos(j*tau/6);
    O(x,17.17,z,1.95,1.89,1.97,pick(rose,0xf29225,mint,red,gold),true);
    O(x-.23,18.96,z,.76,.21,.38,leaf)
   }
   O(52,18.41,55,2.17,2.12,2.14,glaze,true);
   mug(65,14,54,tint);chair(27,54,-1,pop);plant(95,0,75,3.64);stack(16,24,4);
   cast(0,50,0,54);pad(52,39);pad(69,83,39);door(14,109,4);
   for(let j=0;j<5;j++)hit(25+j*12.54,17,93.5,'can',j===2?gold:pop,()=>{
    let flags=h.get('spiceRack')|1<<j;h.set('spiceRack',flags);
    if(flags===31)h.win('spice','Kitchen percussion',415);
    else if(!h.get('spice'))h.toast('Another spice rings out','Knock all five off the counter.')
   });
   goal('spice','Kitchen percussion','Shoot five tins along the kitchen counter. Try a shot from the island.',52,15,52);
  }
  if(id===1){
   carpet(51,54,66,59);poster(89,29,109,16,pop);
   for(let j of pm){
    b(57+31*j,9,87,7,18,23,pop,true);
    b(57+31*j,17.8,87,7.26,1.54,23.4,tint,true)
   }
   for(let k of pm)for(let a of pm)b(57+24*k,.59,87+9*a,3.38,1.16,3.12,trim,true);b(57,5,87,55,9,24,base,true);b(57,16,97,56,16,5,base,true);
   for(let j=0;j<3;j++){
    let x=57+(j-1)*18.3;b(x,10,85,18.02,3,19,tint,true);b(x,17,94,18,14,5,tint,true);
    if(j===2)b(x,16,87,10,10,4,pop).rotation.z=.31
   }
   table(53,51,33,20,8);mug(43,8,51,cream);
   b(61,8.68,50,6,1.25,12,ink,true);
   for(let j=0;j<5;j++)for(let s of pm)C(61+s,9.45,46+j*2,.73,.33,j?white:s>0?red:gold,7);
   // The lounge cabinet fits the return wall, with its controls facing the sofa.
   if(species===0){
    b(85,13,8.6,34,26,13.5,paper,true);b(85,26,8.6,36,2,14.4,trim,true);
    b(85,10.2,15.47,22,18,1.2,choco);b(85,9.77,16.2,20,17,.72,ink);
    for(let j=0;j<7;j++){
     C(76+j*3,2.12,17,1.51,3.4,j%2?base:glaze,12,1.23);
     C(76+j*3,4,17,1.7,.48,cream);
     flowerHead(76+j*3,8+sin(j*4),17,1.68,j%2?rose:pop)
    }
    for(let k of pm){C(85+12*k,29.6,8,2.14,5.2,pop,14,1.41);O(85+12*k,33,8,2.71,2.21,2.6,rose)}
    art(85,22.14,15.53,8.1,5.57,8)
   }else if(species===1){
    table(86,10,34,14,9,trim);
    b(86,21,8,33.4,23,4,ink,true);art(86,21,10.12,30.43,20.64,11);
    for(let j=0;j<4;j++){C(76+j*7,9.69,14,2.14,1.25,j%2?red:leaf);C(76+j*7,10.42,14,1.69,.38,light)}
    C(86,35.79,8,5,2.64,trim,24).rotation.x=pi/2;C(86,35.79,9.54,4.49,.62,cream).rotation.x=pi/2;
    b(86.23,37,10,.56,2.62,.53,ink);b(87.22,35.8,10,2.53,.62,.56,ink)
   }else if(species===2){
    b(86,12,9,33.1,24,14,choco,true);b(86,24.82,9,35,1.63,15,oak,true);
    b(86,9.47,16.21,24,18,.76,ink);
    for(let j of pm)for(let k=0;k<5;k++)b(86+14*j,k*4+2,16.4,3.8,3.88,.93,k%2?trim:brass);
    for(let j=0;j<8;j++)O(77.8+j*2.31,3.7+sin(j*4),17.16,1.48,j%2?4.6:2.98,.78,j%2?red:light).rotation.z=sin(j)*.24;
    for(let j of pm)b(86,2.46,18.3,19,1.29,1.36,oak).rotation.z=j*.19;
    C(86,31.8,8,6.9,3,brass).rotation.x=pi/2;C(86,31.8,9.71,5.82,.65,ink).rotation.x=pi/2;
    art(86,31.8,10.18,8.74,8.7,8)
   }else if(species===3){
    b(85,11.1,8,32,22.2,12,trim,true);
    for(let j=0;j<4;j++){
     let x=73+j*8;b(x,13,14.23,7.57,15,.83,glaze);b(x,13,14.77,6.18,13.76,.27,paper);
     O(x,12.69,15.1,.57,.66,.54,brass)
    }
    b(85,23,8,34,1.82,12.8,cream,true);
    for(let j=0;j<3;j++){
     let x=74+j*11;C(x,26,9,4,4.2,pop);C(x,28,9,4.18,.96,cream);
     O(x,29,9,1.69,1.69,1.69,red)
    }
   }else{
    table(85,10,34,14,10,trim);b(85,20,10,33,20,13,trim,true);
    b(85,20,16.63,30.17,16.74,.35,0x11658d);
    for(let j=0;j<19;j++)O(71+j*1.52,12+rand(),17.06,1.21,.7,.62,j%2?paper:gold);
    for(let j=0;j<4;j++){
     const fish=group(anim,...p(85,18,17.17));
     const skin=mesh(fish,seg,palette[(j+1)%6]);skin.scale.set(1.62,.91,.43);
     const fin=mesh(fish,seg,gold,1.42,0,0);fin.scale.set(.71,.92,.26);
     mesh(fish,seg,ink,-.71,.13,sz*.36).scale.setScalar(.16);
     h.tick((d,t)=>{fish.position.x=X(85)+10.69*sin(t*.68+j*1.56);fish.position.y=f+16+j*2.62+sin(t*2+j);fish.scale.x=cos(t*.68+j*1.56)>0?-1:1})
    }
   }
   plant(12,0,82,3.32);plant(90,0,43,3.77);stack(21,23,3);pad(64,68,32);
   puppet(49,11.55,84,caramel,1.76);
   act(49,13,83,'Ask '+who,()=>h.say(who,h.get('show')?'They came back for an encore!':'The '+venue+' went dark last night. Dot hid under the kitchen island, Blue ran into the '+garden+' and Pip kept reading. I saved the winding key on the trunk by the bed.'));
   for(let j=0;j<3;j++)hit(19,0,43+j*3,'block',palette[j]);
   const leaps=[[22,23,6],[52,51,8],[40,84,11.55]];
   for(let j=0;j<leaps.length;j++){
    let [x,z,y]=leaps[j];h.box(...p(x,y+.21,z),3.21,.45,3.21);C(x,y+.18,z,2.46,.31,gold,16);C(x,y+.37,z,1.94,.12,base);
    C(x,y+.45,z,1.23,.11,light);
    act(x,y+1,z,['Start the sofa relay','Tag the coffee table','Finish by '+who][j],()=>{
     if(j===0){h.relay=1;h.stopAt=time+32;h.toast('32 seconds','Touch the gold button on the coffee table!')}
     if(j===1){h.relay=2;h.toast(Math.ceil(h.stopAt-time)+' seconds','Reach the sofa button!')}
     if(j===2){h.relay=0;h.win('relay','Cushion spring',575)}
    },()=>!h.get('relay')&&(h.relay||0)===j,3.8)
   }
   h.tick(()=>{if(h.relay&&h.stopAt<time){h.relay=0;h.toast('One more bounce?','Start on the books in the '+host+'.')}});
   goal('relay','Cushion spring','Climb the books in the '+host+'. Press the three gold buttons before time runs out.',22,6,23);
   pad(23,12,26);pad(43,34,29);pad(40,68,32)
  }
  yield;
  if(id===2){
   carpet(55,56,62,72,pop);table(55,57,32,58,15);
   for(let j of pm)for(let k=0;k<3;k++){
    let z=40+k*17;
    let x=55+j*10;
    table(55+j*24,z,10,11,8.2,base);b(55+j*28.4,14,z,1.18,13,11,base,true);
    for(let n of pm)b(55+j*27.7,15,z+n*3,.23,9,1.32,tint);
    C(x,15.29,z,4.4,.45,cream,18);C(x,15.55,z,3.53,.17,skyBlue,18);
    C(x,15.66,z,3.09,.18,white,18);
    b(x,15.3,z+5.1,6.72,.37,.49,ink);O(x-3,15.35,z+5.1,1.5,.29,1.02,brass);
    mug(55+j*4.2,15,z+4,pop,1.13);
   }
   b(55,15.11,57,5,.21,58.12,tint);plant(55,15,56,1.77);
   plant(95,0,25,4.83);trunk(17,90,25,base);shelf(92,105,28,3);poster(19,27,109,19,pop);
   pad(52,20,37);pad(53,93,37);stack(21,29,3);
   // A 3D dinner bell with its clapper missing. Repair lights every candle on the runner.
   C(17,13.35,90,6.61,8.9,gold,18,2.41);C(17,9.45,90,7,.77,brass);
   C(17,19,90,1.14,4.5,oak);C(17,21.34,90,1.61,.81,gold);
   pad(19,75,33);const fire=group(anim);fire.visible=!!h.get('supper');
   for(let z of [33,46,68,81]){
    C(55,16,z,1.26,1.45,brass,10,.52);C(55,18,z,.68,3.22,cream);
    let q=mesh(fire,globe,light,...p(55,20.64,z));q.scale.set(.6,1.1,.63)
   }
   act(17,10,84,'Ring the dinner bell',()=>{
    if(!h.get('clapper')){h.toast('No clapper','Check the '+holder+' stool upstairs.');return}
    h.win('supper','Dinner by candlelight',475);fire.visible=true
   });
   goal('supper','Dinner by candlelight',()=>h.get('clapper')?'Fit the brass weight into the big bell by the table.':'The dinner bell lost its brass weight. Search beneath the '+holder+' stool upstairs.',17,10,84);
   for(let j=0;j<3;j++)hit(81+j*4,0,69+j*3,'gift',palette[j]);
  }
  if(id===3){
   carpet(50,50,74,65,leaf);
   for(let [x,z,w] of [[17,22,4.28],[86,15,3.78],[96,67,4.2],[32,97,3.52],[75,94,3.74],[13,73,4.03],[96,37,3.71]]){
    plant(x,0,z,w,palette[~~(rand()*6)])
   }
   table(49,79,46,12,13,cream);
   for(let j=0;j<4;j++)plant(31+j*12,13,79,2.07,j%2?base:pop);
   b(50,7,79,41,.8,11.4,oak,true);for(let j=0;j<6;j++)C(36+j*5.5,9.12,78,1.45,3,caramel,8,2.31);
   // Each family tends a different conservatory. Progress from earlier saves
   // uses the same five-bit ledger. Already-completed work stays completed.
   const quest=pick('Roses on the breeze','The orchard line','Firefly lanterns','Five jars of jam','The butterfly house'),
     nudge=pick('Burst the five rose balloons. Check the top of the watering can.',
     'Turn the orchard railway green. Hit the five red signals beside the winding track.',
     'The lamp has gone dark. Catch the five golden fireflies in your sights and tag them as they float.',
     'Fill the copper jam pot. Roll into the five escaped strawberries before they can scurry away.',
     'Bring five butterflies to the birdbath. Walk close and gently catch each one when it dips.');
   cast(1,90,0,82);pad(49,65);trunk(95,91,16,base);
   const saved=()=>h.get('seedFlags'),bit=j=>1<<j;
   function found(j){
    if(h.get('seeds')||saved()&bit(j))return;
    const v=saved()|bit(j);h.set('seedFlags',v);
    if(v===31)h.win('seeds',quest,525);
    else h.toast(pick('A petal drifted down','Signal clear','A light in the dark','Back in the pot','Wings at rest'),v.toString(2).split('1').length-1+' / 5')
   }
   const points=[];
   if(species===0){
    C(34,6.16,44,6.2,12.3,base,24);C(34,12.33,44,6.51,.66,tint);
    C(34,12.74,44,4.92,.26,ink);wallArt(34,6.18,37.71,6.31,6.86,8+species%3);
    h.box(...p(34,6.33,44),10.5,12.6,10.5);
    mesh(g,new T.TorusGeometry(5.39,.71,8,32),base,...p(28,7.82,44));
    wire(37,3.2,44,48,17,44,1.45,base);
    let spout=C(48.41,17.54,44,1.5,2.1,gold,14,3.15);spout.rotation.z=-sx*.7;
   }else if(species===1){
    let track=u=>[54+29*cos(u),40+19*sin(u)];
    for(let k=0;k<48;k++){
     const a=k*tau/48,[x,z]=track(a);
     b(x,.34,z,6,.42,.74,oak).rotation.y=-sx*sz*atan2(29*sin(a),19*cos(a));
     for(let q of pm)wire(x+q*1.87*cos(a),.64,z+q*1.87*sin(a),54+(29+q*1.87)*cos(a+tau/48),.64,40+(19+q*1.87)*sin(a+tau/48),.226,brass)
    }
    let loco=new T.Group();critter27(h,loco,red,1);const train=batch(loco);train.scale.setScalar(1.8);anim.add(train);
    h.tick((dt,t)=>{let a=h.get('seeds')?t*.53:.54,[x,z]=track(a);train.position.set(...p(x,.77,z));train.rotation.y=atan2(-sx*29*sin(a),sz*19*cos(a))});
   }else if(species===2){
    C(34,1.25,44,7.75,2.5,brass);C(34,4.43,44,5.11,3.88,trim,20,7.15);
    C(34,6.86,44,6.85,1.42,gold);C(34,20.52,44,7.56,5.32,trim,24,2.44).rotation.z=pi;
    for(let i=0;i<6;i++){let a=i*pi/3;C(34+6*cos(a),12.75,44+6*sin(a),.41,11.7,brass)}
    C(34,23.33,44,2.07,1.3,brass);mesh(g,new T.TorusGeometry(2.14,.395,8,28),gold,...p(34,25.5,44));
    let lightOrb=mesh(anim,globe,light,...p(34,12.51,44));
    h.tick(()=>lightOrb.scale.setScalar(.59+saved().toString(2).split('1').length*.61));
    h.box(...p(34,11.41,44),11.61,22.82,11.6)
   }else if(species===3){
    C(34,5.15,44,7.81,10.3,brass,28,6.53);C(34,10.32,44,8.06,.65,cream);C(34,10.7,44,7.6,.16,0xb12445);
    for(let sign of pm)mesh(g,new T.TorusGeometry(2.28,.64,8,24),choco,...p(34+sign*7.78,8.63,44));
    h.box(...p(34,5.4,44),13.52,10.8,13.52);
    wire(32,10.68,44,25,23.57,44,.57,caramel);O(25,23.49,44,1.49,2.75,.68,caramel).rotation.z=sx*.51
   }else{
    C(34,1,44,5.42,2,cream,24,6.8);C(34,6.41,44,2.43,9.1,tint,24,3.61);
    C(34,12.3,44,9.05,3.15,cream,32,3.91);C(34,13.91,44,8.49,.161,skyBlue,32);
    h.box(...p(34,5.5,44),6.84,11,6.84);h.box(...p(34,12.41,44),14.35,3.18,14.35);
    for(let i=0;i<5;i++)O(34+5*sin(i*1.27),14.06,44+4*cos(i*1.27),1.73,.16,1.09,leaf)
   }
   for(let j=0;j<5;j++){
    const a=(j+.3)*tau/5;
    let x=16+17*j,z=42+sin(j*2.1)*13,y=0;
    if(species===0&&j===1){z=44;y=13}
    if(species===1){
     x=54+35*cos(a);z=40+25*sin(a);y=4.45;
     C(x,.71,z,1.618,1.42,trim);C(x,2.63,z,.349,3.64,ink);C(x,4.34,z,1.27,.32,brass);
     let go=mesh(anim,seg,0x4be56d,...p(x,5.5,z));go.scale.set(.79,1.01,.79);
     h.tick(()=>go.visible=!!(saved()&bit(j)))
    }
    if(species>1)[x,z]=[[16,37],[34,23],[59,38],[87,51],[72,64]][j];
    if(species<3){
     let o=hit(x,y,z,pick('balloon','can','glow27','',''),pick(j%2?tint:pop,red,gold,0,0),()=>found(j));
     points.push(o.center);
     if(species>0)h.tick((dt,t)=>{
      if(saved()&bit(j)){o.alive=false;o.state=2;o.until=Infinity}
      else if(species===2){
       o.obj.position.set(...p(x+5*cos(t*.93+j),4.72+3.25*sin(t*1.32+j*1.93),z+4*sin(t*.71+j)));
       o.obj.rotation.y=t*.94+j;o.center.set(6000+o.obj.position.x,o.obj.position.y+1,6000+o.obj.position.z)
      }
     })
    }else{
     const berry=species===3;
     let cur=group(anim,...p(x,1.3,z)),world=L17(...p(x,1.3,z));
     points.push(world);
     const blob=(parent,u,v,w,A,B,D,c)=>{let q=mesh(parent,seg,c,u,v,w);q.scale.set(A,B,D);return q};
     if(berry){
      let shell=mesh(cur,new T.LatheGeometry([[.01,-1.27],[.47,-.96],[1.11,-.21],[1.24,.51],[.95,1.07],[.06,1.14]].map(q=>new T.Vector2(...q)),20),red);
      for(let i=0;i<7;i++){let l=i*tau/7;blob(cur,.56*cos(l),1.126,.56*sin(l),.671,.154,.316,leaf).rotation.y=-l;for(let k=0;k<2;k++)blob(cur,(k?1.23:1.04)*cos(l),k?.43:-.27,(k?1.23:1.04)*sin(l),.1,.174,.1,cream)}
     }else{
      blob(cur,0,0,0,.243,.239,1.077,ink);
      for(let s of pm){let wing=group(cur);blob(wing,s*1.02,0,.34,1.016,.164,1.15,palette[j]);blob(wing,s*.83,0,-.66,.789,.169,.76,rose);blob(wing,s*1.23,.147,.67,.437,.083,.463,cream);
       h.tick((dt,t)=>wing.rotation.z=s*(.57+.52*sin(t*10.83+j)))
      }
     }
     h.tick((dt,t,v)=>{
      let done=saved()&bit(j),air=t*2.32+j;
      if(done){cur.position.set(...p(34+4*sin(a),berry?11.46:14.64,44+4*cos(a)));cur.rotation.z=0;return}
      cur.position.set(...p(x+4.69*cos(t*1.35+j),berry?1.32+.31*abs(sin(air)):3.2+1.82*cos(air),z+3.7*sin(t*.97+j)));
      cur.rotation.z=berry?.27*sin(air):0;cur.rotation.y=t*.81+j;
      world.copy(cur.position);world.x+=6000;world.z+=6000;
      if(v.distanceToSquared(cur.position)<10.94&&(berry||cur.position.y<2.83)){spark(world,14,gold,6);sfx('pop');found(j)}
     })
    }
   }
   goal('seeds',quest,nudge,51,1,50);
   h.tasks.at(-1).route=()=>points.find((o,j)=>!(saved()&bit(j)))||points[0];
   let token=group(anim,...p(48,15,79));token.visible=!h.get('supply');
   for(let j=0;j<5;j++){let q=mesh(token,seg,gold,sin(j*tau/5)*1.28,cos(j*tau/5)*1.28,0);q.scale.set(1,1,.63)}
   h.tick((d,t)=>{token.rotation.y=t*2});act(48,14,79,'Pick up the '+part,()=>{
    h.set('supply');token.visible=false;h.toast('Found a '+part,'Bring it to the '+labels[6]+'.')
   },()=>!h.get('supply'));
  }
  if(id===4){
   carpet(55,60,83,70,tint);
   // Side openings and the space under the frame always stay clear.
   for(let s of pm)for(let t of pm){
    const y=pick(35,9,13,28,10);
    b(59+s*20,y*.5,71+t*29,2.22,y,2.22,trim,true);
    O(59+s*20,y+.62,71+t*29,1.37,1.44,1.37,gold,true)
   }
   if(species===0){
    for(let s of pm){
     b(59+s*20,34,71,1.88,1.65,58,caramel,true);
     b(59,34,71+s*29,40,1.65,1.88,caramel,true);
     for(let n=0;n<8;n++){let x=41.5+n*5;O(x,32.3,71+s*29,2.64,2.4,1.53,n%2?base:rose)}
     for(let a of pm)C(59+s*20,23.4,71+a*29,2.76,19,glaze,16,1.81)
    }
    b(59,35.5,71,42,1.51,60,paper,true);
    poster(59,34,110,16,base)
   }else if(species===1){
    // The skirt suggests the wheels of a train without closing the crawlspace.
    for(let s of pm){
     for(let j of [-1,1]){
      C(59+20.65*s,4.94,71+18*j,4.89,2,ink).rotation.z=pi*.5;
      C(59+21.91*s,4.94,71+18*j,3.85,.59,red).rotation.z=pi*.5;
      C(59+22.35*s,4.94,71+18*j,1.41,.53,brass).rotation.z=pi*.5;
      h.box(...p(59+20.6*s,4.94,71+18*j),2.17,9.74,8.61)
     }
     b(59+22.67*s,4.94,71,.51,1.19,36.15,brass)
    }
    b(59,16,41,41,6.37,2,base,true);b(59,19,41,42,1,2.5,gold,true);
    for(let i=0;i<9;i++)b(43+i*4,15.5,39.79,2.1,3.57,.73,white).rotation.z=.4;
    b(59,32,100,39,15,2.3,base,true);
    for(let s of pm){b(59+9*s,32,98.7,15.6,10.74,.57,cream);b(59+9*s,32,98.28,14.5,9.4,.33,skyBlue)}
    b(59,40,99,42,1.88,5.64,trim,true)
   }else if(species===2){
    b(59,16,41,41,6.37,2,trim,true);b(59,19,41,42,1,2.5,gold,true);
    for(let r of [14,13,11])C(59,26,100,r,2.57+(14-r)*.24,r===14?brass:r===11?trim:ink,36).rotation.x=pi/2;
    for(let l=0;l<7;l++)O(59+11.8*cos(l*pi/6),26+11.8*sin(l*pi/6),98.42,.59,.59,.32,light);
    O(59,30,98.38,4.5,4.5,.43,gold,true);O(61,31,97.9,4.15,4.15,.44,trim,true);
    h.box(...p(59,31,100),21.49,14.42,2.55)
   }else if(species===3){
    for(let s of pm){
     for(let t of pm)for(let n=0;n<5;n++)C(59+s*20,2+n*5.53,71+t*29,1.68,2.86,cream);
     wire(59+20*s,28,42,59,42,42,1.4,caramel);wire(59+20*s,28,100,59,42,100,1.4,caramel);
     b(59+s*10,35,71,27,1.93,62,caramel).rotation.z=-sx*s*.61;
     for(let k=0;k<8;k++){O(59+s*(1.5+k*2.72),41.17-k*1.88,39.9,1.91,1.56,.88,cream);
      O(59+s*(1.5+k*2.72),41.17-k*1.88,39.05,.71,.83,.55,palette[k%6])}
    }
    b(59,42,71,2.67,2,61.8,cream);
    for(let j=0;j<9;j++)h.box(...p(59+(j-4)*5,42-abs(j-4)*3.48,71),5,3.6,62)
   }else{
    // Tent stays open at both ends. Narrow side slats back up the canvas visually and physically.
    for(let s of pm){
     b(59+s*10.43,28,71,37.4,1.16,60,tint).rotation.z=-sx*s*.973;
     for(let t of pm)wire(59+s*21,12.44,71+t*30.74,59-s*1.91,45.27,71+t*30.74,.71,oak);
     for(let j=0;j<8;j++)h.box(...p(59+s*(1.31+j*2.61),42-j*3.89,71),2.67,4.32,60)
    }
    b(59,43.3,71,1.47,1.5,61,oak);
    for(let j=0;j<11;j++){let x=40+j*3.8,y=31.5+5.31*(1-sin(j*pi/10));
     if(j)wire(x-3.8,31.5+5.31*(1-sin((j-1)*pi/10)),40,x,y,40,.09,trim);O(x,y-.66,40,.68,.98,.68,j%2?light:rose)}
   }
   shade(59,0,71,67,78);b(59,8,71,41,3,59,choco,true);b(59,11,71,39.93,4.39,57,cream,true);
   b(59,16,100,39,19,2.32,base,true);
   for(let s of pm)O(59+s*9,15.32,91,9,3.14,6,white,true);
   for(let j=0;j<5;j++)for(let k=0;k<5;k++){
    b(43+j*8,13.46,46.2+k*8,7.98,.57,7.99,palette[(j+k*2+species)%6]);
    if((k+j)%3===0)b(43+j*8,13.78,46.2+k*8,2.75,.16,2.75,cream).rotation.y=.785
   }
   b(59,14,84,40.11,1.2,4,white);
   for(let s of pm){
    b(59+s*20.19,10.54,62,.54,6.42,39.9,tint);
    for(let j=0;j<9;j++)O(59+s*20.28,7.23,46+4*j,.67,.92,.92,pop)
   }
   trunk(90,33,21,pop);table(20,81,19,19,12);stack(21,28,4);plant(94,0,82,3.31);
   C(20,13,81,4.68,2,brass);C(20,20,81,.65,13,brass);C(20,28,81,8,10,light,18,4.71);C(20,23,81,8.13,.64,pop,18);
   poster(20,26,109,16,pop);
   puppet(56,13.91,68,base,2.21);pad(57,31,35);pad(86,65,36);pad(21,64,37);pad(89,49,34);door(14,109,0);
   for(let j=0;j<4;j++)hit(58+j*3,0,61,'block',palette[j]);
   let key=group(anim,...p(90,11.12,33));key.visible=!h.get('key');
   mesh(key,new T.TorusGeometry(1,.28,6,14),gold);cube(key,0,-1.54,0,.56,1.83,.51,gold);
   cube(key,.41,-2.33,0,1.02,.45,.59,gold);h.tick((dt,t)=>{key.rotation.y=2*t});
   pad(89,20,29);
   act(90,10.2,33,'Pocket the winding key',()=>{key.visible=false;h.win('key','Key to the theatre',240)},()=>!h.get('key'));
   goal('key','Key to the theatre','Check the toy trunk at the foot of the bed in '+labels[4]+'.',90,10.2,33)
  }
  if(id===5){
   carpet(57,49,68,46);
   for(let s of pm)shelf(56+35*s,105.7,30,4);
   for(let j=0;j<4;j++)stack([20,38,73,92][j],22+(j%2)*4,3+j);
   if(species===0){
   // Baby upright, individually edged keys and a sheet of manuscript
   b(56,14,95,33,28,9,choco,true);b(56,28,95,34,1.22,10,caramel,true);
   b(56,20,90.27,29,9,.83,ink);b(56,19,89.67,13,8,.49,white);
   for(let j=0;j<5;j++)b(56,17+j,89.38,11,.12,.16,ink);
   for(let j=0;j<6;j++)O(52+j*1.45,18+sin(j*5),89.21,.56,.4,.1,ink);
   b(56,12.91,87,32,1.88,7.31,ink,true);
   for(let j=0;j<17;j++){
    b(41.4+j*1.81,14,86.65,1.76,.62,6.41,cream);
    if(![2,6].includes(j%7))b(42.22+j*1.81,14.71,88.05,.81,.84,3.61,ink)
   }
   }else{
    table(56,94,34,15,14,trim);
    b(56,16,99.2,32,4,1.76,oak,true);b(56,19,99.2,32.4,2,2,glaze,true);
    for(let k=0;k<3;k++)book(66,14+k*2,94,8,7,palette[k]);
    mug(44,14,94,pop);
    if(species===1){
     b(55,15,92,9,2,7,ink,true);C(55,16.8,92,2,.5,gold);wire(55,17,92,55,19,88,.38,gold);O(55,19,88,1.55,.87,1.17,trim);
     for(let n=0;n<4;n++)b(51+n,16,91,.72,.3,5.37,cream)
    }else if(species===2){
     C(55,15,93,4.58,1.61,brass);C(55,20,93,.39,10,brass);O(55,25,93,2.15,2.14,2.15,gold);
     for(let j of [0,1]){let arm=group(anim,...p(55,25,93));arm.rotation.x=j===0?.26:-.62;
      let rim=mesh(arm,new T.TorusGeometry(4+j*3,.14,5,31),gold);rim.rotation.x=pi/2;
      mesh(arm,globe,palette[j],4+j*3,0,0).scale.setScalar(1.12);
      h.tick((dt,t)=>{arm.rotation.y=t*(1.62-.81*j)})}
    }else{
     book(55,14,92,12,9,tint);b(55,16.12,92,11,.19,8,cream);
     for(let k=0;k<6;k++)b(54,16.27,89.5+k,6+sin(k),.097,.3,base)
    }
   }
   poster(56,33,110,18,base);
   table(56,74,20,9,8,base);cast(2,20,6.14,22);
   table(84,49,23,19,12);stack(18,69,5);
   for(let i=0;i<4;i++)book(83,12+2*i,49,13,10,palette[i]);
   pad(17,34,26);pad(41,72,35);pad(80,66,37);
   let ball=group(anim,...p(56,1.34,74));ball.visible=!h.get('clapper');
   mesh(ball,globe,gold).scale.setScalar(1.31);
   act(56,1,74,'Collect the brass weight',()=>{
    h.set('clapper');ball.visible=false;h.toast('Bell clapper','It belongs downstairs in '+labels[2]+'.')
   },()=>!h.get('clapper'));
   for(let j=0;j<3;j++)hit(20,0,44+j*4,'can',palette[j]);
   goal('company','Casting call',()=>['Dot hides below the kitchen island.','Blue is behind a planter in the '+garden+'.','Pip went upstairs to read a stack of books.'].filter((a,j)=>!(seen&(1<<j)))[0]||'Everyone is back.',19,7,22)
  }
  yield;
  if(id===6){
   carpet(55,46,74,52,pop);
   table(54,67,62,33,14);stack(20,22,5);chair(92,69,1,base);
   shelf(20,105,28,4);shelf(92,105,27,3);plant(91,0,27,4);
   pad(49,40,36);pad(63,91,37);
   b(54,14.15,67,60,.28,31,base);
   const desk=(x,z,w,d,col)=>b(x,14.34,z,w,.14,d,col);
   if(h.role==='train'){
    for(let s of pm){
     for(let j of pm){desk(54,67+s*9+j*1.4,46,.36,ink);desk(54+s*22+j*1.4,67,.36,19,ink)}
     for(let k=-10;k<=10;k++)desk(54+2*k,67+s*9,.55,3.7,brass)
    }
    for(let i=0;i<4;i++){
     let x=38+10*i;
     b(x,17,76,8,3.43,4,palette[i],true);b(x,19,76,8.3,.72,4.34,ink);
     for(let s of pm)for(let t of pm){let z=76+t*2.02;
      C(x+s*2.5,15.63,z,1.1,.46,ink).rotation.x=pi/2;
      b(x+s*2.14,17.72,z,2.75,1.46,.35,cream)}
    }
    C(71,21,76,1.42,4,ink);C(71,23,76,2,.81,gold)
   }else if(h.role==='clock'){
    for(let j=0;j<3;j++){
     let x=39+14.3*j,z=70+j%2*3;
     for(let i=0;i<12;i++){let a=i*pi/6;b(x+6.35*sin(a),15.65,z+6.35*cos(a),1.8,1.82,2.82,gold).rotation.y=a*sx*sz}
     C(x,15.42,z,6.38,2,gold,20);C(x,16.51,z,4.92,.26,choco,16);C(x,17,z,1.21,3,cream);
     h.box(...p(x,15.5,z),10.12,2.1,10.12)
    }
    b(79,26,81,9,23,2.2,oak,true);C(79,33,79,5,.68,gold,16).rotation.x=pi/2;
    C(79,33,78.6,4.51,.54,cream,16).rotation.x=pi/2;
    b(79,34.5,78, .42,3.3,.53,ink);b(77.84,33,78,2.7,.55,.5,ink)
   }else if(h.role==='nursery'){
    for(let j=0;j<4;j++){
     let x=32+j*14,z=76;
     let kite=b(x,26+j%2*6,z,10,.7,10,palette[j]);kite.rotation.set(.88,.784,0,'XYZ');
     wire(x,32+j%2*6,z-5,x,20+j%2*6,z+5,.31,cream);
     wire(x,20+j%2*6,z+5,x+3,14,z,.27,cream);
     for(let n=0;n<4;n++)O(x+.7*n,19.65+j%2*6-n*1.4,z+4-n,1.39,.47,.57,palette[n+2])
    }
    for(let j=0;j<4;j++){let x=63+j*5;C(x,17,58,1.82,5,palette[j]);for(let y of [14.68,19.5])C(x,y,58,2.1,.51,caramel)}
   }else if(h.role==='tea'){
    C(57,15,72,9,.79,tint);O(57,20.3,72,6.4,5.91,6.42,cream,true);C(57,25.7,72,4.41,1.03,pop);
    O(57,27,72,1.24,1.34,1.24,gold);wire(60,18,72,68,25,72,1.66,cream);
    mesh(g,new T.TorusGeometry(4.1,.76,6,16),gold,...p(51,20,72));h.box(...p(57,20.43,72),10,10.7,10);
    for(let j=0;j<2;j++)for(let s of pm){C(56+s*18,14.5,62+13*j,4,.43,cream);mug(56+s*18,14.73,62+13*j,palette[j*2+1],2)}
   }else{
    C(53,15,72,10,.51,white,24);
    for(let j=0;j<3;j++){
     let r=9-2.5*j;C(53,17+j*4,72,r,4,caramel,20);C(53,18.7+j*4,72,r+.21,1.21,j===1?cream:rose,20);
     for(let k=0;k<9;k++)O(53+(r-.61)*sin(k*tau/9),19.57+j*4,72+(r-.61)*cos(k*tau/9),.79,.77,.71,cream)
    }
    for(let j of pm)for(let k=0;k<4;k++){let x=53+j*18,z=57+k*6;C(x,15.9,z,1.89,2.65,tint);O(x,18,z,2.2,1.9,2.2,cream);O(x,19.68,z,.71,.71,.71,red)}
   }
   book(48,14.4,57,11,7,cream);
   b(48,16.46,57,7.83,.14,5.36,pop);
   for(let i=0;i<3;i++)hit(24+i*4,0,45,'gift',palette[i]);
   // A resident-specific toy lives on the floor below the craft table.
   const ID='encore',end=t=>h.win(ID,t,575),open=()=>!h.get(ID);
   if(h.role==='train'){
    // A little wooden train runs under the trestle. Each signal unlocks one arch.
    const stops=[[33,24],[69,24],[71,61]],train=group(anim),wood=new T.Group();
    cube(wood,0,1.29,0,3.25,1.63,5.8,red);cube(wood,0,3,-1.76,3.14,2.2,2.47,base);
    cube(wood,0,4.24,-1.76,3.85,.42,3,cream);cyl(wood,0,2.81,1.41,.62,2.1,ink,9,.84);
    for(let a of pm)for(let s of pm)cyl(wood,a*1.57,.94,s*1.89,.91,.41,gold,10).rotation.z=pi/2;
    train.add(batch(wood));let lights=[];
    for(let j=0;j<3;j++){
     let [x,z]=stops[j],dx=j===2?1:0;
     for(let k of pm)b(x+dx*5*k,3,z+(1-dx)*5*k,.77,6,.77,base);
     b(x,6.35,z,dx?11:.8,.84,dx?.8:11,base);
     let lamp=mesh(anim,globe,light,...p(x,6.38,z));lights.push(lamp);
     act(x,1,z,'Clear signal '+(j+1),()=>{h.set('station',j+1);if(j===2)end('All aboard!');else h.toast('Green light!','Meet the train at signal '+(j+2))},()=>open()&&h.get('station')===j)
    }
    h.tick((d,t)=>{
      let k=h.get('station'),run=t%12,m=k===3?Math.floor(run/3):k;
      let [a,c]=stops[m%3],[x,z]=stops[(m+1)%3];
      let u=k===3?run%3/3:0;
      train.position.set(...p(a+(x-a)*u,.07,c+(z-c)*u));train.rotation.y=atan2((x-a)*sx,(z-c)*sz);
      lights.forEach((l,j)=>{l.visible=k===j||k===3;l.scale.setScalar(.94+.16*sin(t*4))})
    });
    goal(ID,'All aboard!','The little engine sits under a signal arch. Clear all three signals to send it around the studio.',33,1,24);
    h.tasks.at(-1).route=()=>{let [x,z]=stops[h.get('station')%3];return L17(...p(x,1,z))}
   }else if(h.role==='nursery'){
    const trail=[[32,24],[72,28],[92,49],[64,71],[35,62]],arcs=[];
    for(let [x,z] of trail){
     let s=group(anim,...p(x,3.6,z));
     mesh(s,new T.TorusGeometry(3.71,.41,6,18),gold);
     mesh(s,new T.TorusGeometry(3.16,.2,5,18),light);
     let i=arcs.length,q=trail[(i+4)%5];s.rotation.y=atan2(sx*(x-q[0]),sz*(z-q[1]));arcs.push(s)
    }
    let n=0,expire=0;
    h.tick((dt,t,v)=>{
     if(n&&t>expire){n=0;h.toast('The wind changed','Try the first hoop again.')}
     for(let j=0;j<arcs.length;j++){
      let a=arcs[j];a.visible=open()&&n===j;
      if(a.visible&&v.distanceToSquared(a.position)<13.8){
       if(!n)expire=t+29;
       spark(h.world(...a.position.toArray()),16,gold,5);a.visible=false;
       if(++n===5){n=0;end('Catch the wind')}else h.toast(n+' / 5 hoops','Keep going! '+Math.ceil(expire-t)+'s left')
      }
     }
    });
    goal(ID,'Catch the wind','Run through all five wind hoops within 29 seconds. The first one is by the books.',32,2,24);
    h.tasks.at(-1).route=()=>L17(...p(trail[n][0],2,trail[n][1]))
   }else if(h.role==='clock'){
    // A physical escapement swings over a painted index. Three catches repair the clock.
    let arm=group(anim,...p(68,13.15,60)),streak=0;
    cyl(arm,0,-4.44,0,.29,9,brass);mesh(arm,globe,gold,0,-9,0).scale.set(1.56,1.56,.64);
    b(68,.14,60,2.88,.25,8,tint);b(68,.32,60,.51,.12,8,cream);
    for(let k of pm)b(68+5*k,.16,60,6,.28,5,ink);
    h.tick((dt,t)=>{arm.rotation.z=open()?.81*sin(t*2.27):0});
    act(68,1,56,'Catch the pendulum',()=>{
     if(abs(arm.rotation.z)>.31)return h.toast('Wait for the middle','Press when the gold weight crosses the pale stripe.');
     if(time<(h.lastBell||0))return;
     h.lastBell=time+.61;if(++streak===3)end('Right on time');else h.toast(streak+' / 3 ticks','Catch the next swing!');
    },open);
    goal(ID,'Right on time','Stand at the stripe below the clockwork table. Catch the pendulum at the middle of three different swings.',68,1,56)
   }else if(h.role==='tea'){
    const guests=[[35,27,rose,'Rose'],[73,31,mint,'Mint'],[64,71,skyBlue,'Bluebell']];
    let caddy=group(anim,...p(48,1,33));cyl(caddy,0,0,0,3.4,2,cream,16);cyl(caddy,0,1.31,0,3.57,.84,pop,16);
    let cap=mesh(caddy,globe,light,0,2.2,0);cap.scale.set(1.88,1.13,1.88);
    const first=()=>guests.findIndex((a,j)=>!h.get('teaCup'+j));
    act(48,1,33,'Pour a cup',()=>{let n=first();if(n<0)return;h.set('cup',n+1);h.toast(guests[n][3]+' tea','Find the bear with the matching coat.')},()=>open()&&!h.get('cup'));
    guests.forEach(([x,z,c,k],j)=>{
      puppet(x,0,z,c,1.3);
      let cup=group(anim,...p(x+3,.21,z));cyl(cup,0,1,0,1.33,2,cream,12,1.57);
      cyl(cup,0,2,0,1.29,.22,c);cup.visible=!!h.get('teaCup'+j);
      act(x,1,z,'Serve '+k,()=>{
       if(h.get('cup')!==j+1)return h.toast(k+' wants '+k.toLowerCase()+' tea','Try the matching bear or visit the tea tin.');
       cup.visible=true;h.set('teaCup'+j);h.set('cup',0);
       if(first()<0)end('Tea for three');else h.toast('Thank you!','Head back to the tin.')
      },()=>!h.get('teaCup'+j))
    });
    goal(ID,'Tea for three','Pour from the big tea tin on the studio rug. Serve each cup to the bear with a matching name.',48,1,33);
    h.tasks.at(-1).route=()=>{let target=guests[h.get('cup')-1];return target?L17(...p(target[0],1,target[1])):L17(...p(48,1,33))}
   }else{
    // A bakery delivery scavenger hunt, with an accumulating stack on a real plate.
    C(69,.41,36,6,.59,cream,20);C(69,.71,36,4.88,.22,skyBlue,20);
    const sweets=[[28,1,26],[39,1,71],[71,1,79],[83,1,46],[58,1,23]];
    let drops=sweets.map(([x,y,z],j)=>{
     let q=group(anim,...p(x,y,z));
     cyl(q,0,0,0,1.53,1.72,caramel,10,1.92);O(x,.23,z,1.81,.11,1.81,brass);
     mesh(q,globe,palette[j],0,1.12,0).scale.set(1.78,1.31,1.78);mesh(q,seg,red,0,2.42,0).scale.setScalar(.52);return q
    });
    h.tick((dt,t,v)=>{
     let flags=h.get('frost')||0;
     drops.forEach((m,j)=>{
      if(flags&1<<j)m.position.set(...p(69+3.48*sin(j*tau/5),1.67,36+3.48*cos(j*tau/5)));
      else if(v.distanceToSquared(m.position)<8.36){flags|=1<<j;h.set('frost',flags);spark(h.world(...m.position.toArray()),14,rose,5);
       if(flags===31)end('Cupcake roundup');else h.toast('On the plate!',flags.toString(2).split('1').length-1+' / 5 cupcakes')}
     })
    });
    goal(ID,'Cupcake roundup','Run into all five stray cupcakes on the studio floor to put them back on the plate.',69,1,36)
   }
   act(48,17,57,'Finish the backdrop',()=>{
    if(!h.get('supply'))return h.toast('The last detail is missing','Look for a '+part+' among the potted plants downstairs.');
    h.win('paper',show,430)
   });
   goal('paper','Final touches',()=>h.get('supply')?'Work on the illustrated book in the '+labels[6]+'.':'Look on the '+garden+' potting table for a '+part+'.',48,17,57)
  }
  if(id===7){
   carpet(54,53,75,82,base);table(56,87,68,28,9,choco);
   // Each venue has its own silhouette, set, and working cue.
   for(let s of pm)b(56+31*s,23,102,2.71,28,9.21,trim,true);
   b(56,39,103,65,4,8.82,trim,true);
   if(species===1){
    b(56,38.7,91,67,1.89,7.22,ink,true);
    for(let n=0;n<19;n++)b(26+n*3.33,38.86,87.36,1.68,1.35,.4,gold).rotation.z=-.68;
    for(let s of pm){
     b(56+30*s,38,89.45,4.12,8.32,3.74,ink);
     for(let t of pm)O(56+30*s,38+t*1.96,87.42,1.42,1.42,.79,t===1?red:mint)
    }
    for(let k of pm)b(56,9.15,84+k*2.42,59,.25,.46,brass)
   }else if(species===2){
    C(56,38,92,8,2.1,brass,32).rotation.x=pi/2;C(56,38,90.79,7.21,.62,cream,32).rotation.x=pi/2;
    for(let j=0;j<12;j++)O(56+6*sin(j*pi/6),38+6*cos(j*pi/6),90.18,.51,.51,.32,ink);
    b(56,40.44,90,.54,5,.5,ink);b(57.78,38,90.17,4,.54,.51,ink);
    for(let s of pm)for(let j=0;j<12;j++){
     let a=j*pi/6;
     b(56+22*s+5*sin(a),39+5*cos(a),92,2.2,3.57,2.71,gold).rotation.z=-sx*a;
     if(!j){C(56+22*s,39,92,5.22,3,brass,24).rotation.x=pi/2;C(56+22*s,39,90.2,3.8,1.15,trim,24).rotation.x=pi/2}
    }
   }else if(species===3){
    for(let j=0;j<12;j++){
     let x=25.75+j*5.5,col=j%2?cream:base;
     b(x,38.6,91,5.53,1.15,13,col).rotation.x=-sz*.29;
     O(x,36.49,84.88,2.77,2.46,1.17,col)
    }
    for(let s of pm)for(let k=0;k<5;k++)C(56+27*s,11.48+k*5.48,90,1.82,2.74,cream)
   }else if(species===4){
    for(let j=0;j<5;j++){
     let x=31+j*12.5;
     wire(x,40,91,x,34,91,.13,trim);b(x,34,91,5.21,5.21,1,palette[j]).rotation.z=pi/4
    }
    for(let s of pm)for(let j=0;j<4;j++)O(56+s*(19+4*j),40,90,4.4,4.68-j%2*2,2.19,paper)
   }
   b(56,24,98,64,30,2,nightBlue,true);
   b(56,39,97,69,5,7,base,true);b(56,37,93,69,1,1,gold);
   if(species===0)for(let k=0;k<13;k++)O(28+k*4.72,34,93.2,2.38,3.17,1.26,pop);
   for(let s of pm)for(let k=0;k<4;k++){
    let x=56+s*(24+k*2.83);
    C(x,23,92+k%2*2,2.1,28,k%2?trim:pop,9,1.79);
    C(x,21,92+k%2*2,2.21,1.21,gold,9)
   }
   for(let k=0;k<24;k++)O(36+rand()*40,15+rand()*15,96.85,.31,.32,.28,light);
   O(67,25,96,5.16,5.16,.66,light,true);
   for(let j=0;j<8;j++)b(37+j*5.6,12,94.6,5.91,6+rand()*9,1.53,ink);
   for(let j=0;j<3;j++)for(let s of pm){
    let x=56+s*pick(19,23,21,23,18),z=18+17*j;
    table(x,z,18,10,7,tint);b(x,11.76,z-4.19,17.83,9.61,1.82,base,true);b(x,16.58,z-4.19,18.17,.67,1.91,gold)
   }
   plant(96,0,22,3.67);stack(16,69,4);
   const castList=palette.slice(0,3).map((_,j)=>puppet(44+j*12,9,84,[rose,skyBlue,tint][j],1.6));
   const updateCast=()=>castList.forEach((m,j)=>m.visible=!!(seen&1<<j));inPlay.push(updateCast);updateCast();
   const set=group(anim,...p(56,24,89));set.visible=!!h.get('paper');
   for(let j=0;j<5;j++){
    let x=(j-2)*5.3,y=j%2?1.66:0;
    if(species===0){cyl(set,x,y,0,1.96,3,rose,10,2.39);mesh(set,new T.TorusGeometry(1.16,.31,4,9),gold,x+2,y,0)}
    else if(species===1){cube(set,x,0,0,4.88,3.8,3,red);cube(set,x,.64,-sz*1.51,3,1.57,.29,cream);for(let s of pm)mesh(set,seg,ink,x+s*1.41,-2,-sz).scale.setScalar(.94)}
    else if(species===2){mesh(set,globe,gold,x,y,0).scale.set(2.39,2.39,.66);cube(set,x,y+.74,-sz*.71,.37,1.62,.27,ink);cube(set,x+.64,y,-sz*.72,1.36,.32,.28,ink)}
    else if(species===3){cyl(set,x,y,0,1.72,2.61,tint,10,2.19);mesh(set,globe,cream,x,y+1.51,0).scale.set(2.21,2,2.21);mesh(set,seg,red,x,y+3.41,0).scale.setScalar(.76)}
    else{cube(set,x,y,0,3.42,3.42,.46,palette[j]).rotation.z=.785;cube(set,x,y-3.54,0,.19,3.61,.33,cream)}
   }
   const showpiece=batch(set);set.removeFromParent();anim.add(showpiece);showpiece.position.copy(set.position);
   let start=-100;
   h.tick((dt,t)=>{
    let run=t-start,playing=run<17;
    showpiece.visible=!!h.get('paper');showpiece.position.x=X(56)+(playing?6*sin(2*run):0);
    showpiece.position.y=f+24+(playing?1.92*sin(run*3.8):0);
    if(playing||run<17.5)castList.forEach((m,j)=>{m.position.y=f+9+(playing?abs(sin(5*run+j))*4:0);m.rotation.z=playing?sin(run*4+j)*.32:0})
   });
   pad(56,63,31);C(56,9.14,76,3.37,.28,gold,14);C(56,9.38,76,2.74,.22,red);h.box(...p(56,9.22,76),4.33,.47,4.33)
   const ready=()=>h.get('key')&&h.get('company')&&h.get('paper');
   act(56,10,76,'Wind the theatre',()=>{
    if(!ready())return h.say('The curtain is stuck',!h.get('company')?'The cast is missing. Ask '+who+' on the big sofa.':!h.get('key')?'The winding key was left on the toy trunk.':'The set designer is still working on the backdrop. Check the studio.');
    start=time;yaw=sz>0?pi:0;pitch=.29;lookTime=6;cameraStep(.02,true);if(!h.win('show','Opening night',1050)){spark(player,20,gold,6);h.toast('Encore!',show)}
   });
   goal('show',show,()=>!h.get('company')?'Bring back all three actors. Ask '+who+' on the sofa.':!h.get('key')?'Find the brass key by the bed.':!h.get('paper')?'Finish the set in the studio.':'Wind the theatre on the lip of the stage.',56,10,76,ready)
  }
  yield
 }
 // Hand the direction marker to the next place that can actually advance the story.
 const at=(id,x,y,z)=>L17(...rooms[id].p(x,y,z));
 for(let t of h.tasks){
  if(t.id==='company')t.route=()=>!(seen&1)?at(0,50,1,54):!(seen&2)?at(3,90,1,82):at(5,20,7,22);
  if(t.id==='paper')t.route=()=>h.get('supply')?t.p:at(3,48,14,79);
  if(t.id==='supper')t.route=()=>h.get('clapper')?t.p:at(5,56,1,74);
  if(t.id==='relay')t.route=()=>h.relay===1?at(1,52,9,51):h.relay===2?at(1,40,12,84):t.p;
  if(t.id==='show')t.route=()=>!h.get('company')?at(1,46,13,83):!h.get('key')?at(4,90,11,33):!h.get('paper')?at(6,48,17,57):t.p
 }
}

