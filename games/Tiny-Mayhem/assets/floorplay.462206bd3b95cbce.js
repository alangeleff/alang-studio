'use strict';
function play38(h){
 const part=h.parts[h.parts.length-1],touch=[],all=[];
 let recover=-1;
 const fx=(x,y,z,color=0xffbf28,n=12)=>{spark(h.world(x,y,z),n,color,5);sfx('pop')};
 function bump(dx,dz,power=11,lift=6){
   if(ride||active||time<recover||home26!==h)return false;
   const d=hypot(dx,dz);
   recover=time+.84;
   vel.x+=d>.001?dx/d*power:0;vel.z+=d>.001?dz/d*power:power;
   vel.y=max(vel.y,lift);grounded=false;
   sfx('pad');spark(player,7,0xffd077,4);return true
 }
 function prop(x,y,z,model,{r=1,cy=1,color=0xffbf28,points=55,respawn=30,angle=0,onHit=null,touch:contact=false}={}){
   const obj=batch(model);obj.position.set(x,y,z);obj.rotation.y=angle;part.live.add(obj);
   const o={obj,part,r,h:cy*2,center:h.world(x,y+cy,z),state:0,alive:true,until:0,out11:true,isBug:true,lane17:true,floor38:true,
    move(x,y,z){obj.position.set(x,y,z);this.center.set(x+6000,y+cy,z+6000)},
    hit(dir,g,damage){
      if(!this.alive||h!==home26)return false;
      this.alive=false;this.state=2;this.until=time+respawn;obj.visible=false;
      if(points)point(points);
      spark(this.center,12,color,5);sfx('pop');
      if(onHit)onHit(this,dir,g,damage);
      return true
    }};
   if(contact)touch.push(o);
   laneTargets17.push(o);h.targets.push(o);all.push(o);return o
 }
 h.tick((dt,t,p)=>{
   if(p.z< -126)return;
   for(const o of touch)if(o.alive){
     const c=o.center,x=player.x-c.x,z=player.z-c.z;
     if(abs(x)>o.r+1||abs(z)>o.r+1||abs(player.y+.82-c.y)>o.r+.77)continue;
     if(x*x+z*z<(o.r+.52)**2)o.hit()
   }
 });
 return h.play38={fx,bump,prop,all}
}

// No. 25. Elsie tests her bears' cars just beyond the runner. The
// grown-ups' tools stay on the bench. These are the things she can reach.
function* floorBell38(h,F){
 const g=h.g,live=h.live,ivory=0xfff0cd,black=0x25253e,teal=0x128180,mint=0x72dbbc,
  red=0xe34239,gold=0xffb72d,pink=0xf47582,blue=0x397acc,plum=0x7a4d83,
  rubber=0x222738,wood=0xd08247,brass=0xd18328,sides=[-1,1],orb=unit27(12,8);
 const oval=(q,x,y,z,w,d,t,c)=>{let m=mesh(q,orb,c,x,y,z);m.scale.set(w,d,t);return m};
 const made=(q,x,y,z)=>{let p=batch(q);live.add(p);p.position.set(x,y,z);return p};
 const hoop=(q,x,y,z,r,t,c,rot=0)=>{let m=mesh(q,new T.TorusGeometry(r,t,6,18),c,x,y,z);m.rotation.x=rot;return m};
 const tile=(x,y,z,w,d,c,a=0)=>{let m=cube(g,x,y,z,w,.023,d,c);m.rotation.y=a;return m};
 function racer(c,i){
   const q=new T.Group();
   oval(q,0,.012,0,1.16,.018,1.721,0x242c41);
   roundBox(q,0,.59,0,1.73,.71,3.14,c,.28);
   cube(q,0,.967,.82,.42,.045,1.05,ivory);
   roundBox(q,0,1.24,-.56,1.66,.65,1.45,c,.27);
   for(let s of sides){
     for(let z of [-.97,.99]){
       cyl(q,s*.91,.454,z,.445,.41,rubber,14).rotation.z=pi/2;
       cyl(q,s*1.136,.454,z,.301,.059,ivory,14).rotation.z=pi/2;
       cyl(q,s*1.178,.454,z,.171,.063,gold,12).rotation.z=pi/2
     }
     cube(q,.57*s,.94,-1.27,.11,.81,.12,black);
     oval(q,.554*s,.65,1.56,.168,.168,.091,0xffed83);
     cube(q,.62*s,.568,-1.58,.24,.14,.13,red);
     cube(q,.874*s,.72,0,.046,.45,.44,ivory).rotation.x=.785;
     cube(q,.899*s,.72,0,.04,.23,.23,gold).rotation.x=.785
   }
   roundBox(q,0,1.393,-1.4,2.05,.185,.52,ivory,.082);
   for(let j=-1;j<=1;j++)cube(q,0,.54+j*.097,1.588,.53,.048,.077,rubber);
   // Cork helmets with ear cut-outs, knitted chins, tinted goggles.
   const fur=i?0x865137:0xf3b359;
   oval(q,0,1.64,-.34,.64,.6,.64,fur);
   oval(q,0,1.918,-.38,.67,.532,.661,c);
   oval(q,0,1.897,-.38,.18,.58,.677,ivory);
   oval(q,0,1.829,.045,.601,.268,.299,black);
   for(let s of sides){
     oval(q,s*.47,2.28,-.465,.229,.228,.161,fur);
     oval(q,s*.47,2.28,-.328,.13,.121,.058,pink);
     oval(q,s*.228,1.904,.289,.119,.052,.064,mint).rotation.z=.28
   }
   oval(q,0,1.57,.224,.279,.2,.209,ivory);oval(q,0,1.641,.414,.101,.071,.044,black);
   return q
 }
 // A double lane made from his discarded raceway. Both lanes take
 // the same direction. The green car gains at every bend.
 {
   const cx=-46,cz=56,rx=16.7,rz=11.5,track=(a,r)=>[cx+(rx+r)*sin(a),cz+(rz+r)*cos(a)];
   const band=(l,r,y,c)=>{
     const pts=[],idx=[];
     for(let j=0;j<=72;j++){
       for(let v of [l,r]){
         const [x,z]=track(j*tau/72,v);
         pts.push(x,y,z)
       }
       let k=j*2;if(j)idx.push(k-2,k-1,k,k-1,k+1,k)
     }
     const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.setIndex(idx);geo.computeVertexNormals();mesh(g,geo,c)
   };
   band(-3.86,3.86,.117,ivory);band(-3.57,3.57,.139,0x3d4660);band(-.087,.087,.158,gold);
   for(let j=0;j<58;j++){
     let a=tau*(j+.5)/58;
     for(let s of sides){
       let r=s*3.77,[x,z]=track(a,r);
       if(j%2)tile(x,.168,z,1.36,.48,red,atan2((rz+r)*sin(a),(rx+r)*cos(a)))
     }
   }
   for(let j=0;j<12;j++)for(let k=0;k<2;k++)tile(cx-.3+k*.6,.192,cz+rz-3.3+j*.6,.604,.606,(j+k)%2?ivory:black);
   let cars=[],key='scramble38',title='The bears hit the brakes';
   for(let i=0;i<2;i++){
     const c=i?teal:red,r=i?-1.81:1.81;
     const a=F.prop(cx,.177,cz+rz+r,racer(c,i),{r:1.51,cy:1.02,color:c,points:75,respawn:9,onHit:()=>{
       if(h.get(key))return;
       if(cars.every(o=>!o.alive)){h.win(key,title,525);return}
       h.toast('One down!','Stop the '+(i?'red':'green')+' car before the first one restarts.')
     }});
     cars.push(a);
     let angle=i?2.43:.32;
     h.tick((dt,t,p)=>{
       angle+=dt*(i?1.48:1.039);
       const [x,z]=track(angle,r);
       a.move(x,.181+.033*cos(27*t),z);
       a.obj.rotation.y=atan2((rx+r)*cos(angle),-(rz+r)*sin(angle));
       a.obj.rotation.z=-.067*sin(angle)**4;
       if(!a.alive||p.y>1.98||p.y<-.1)return;
       let dx=p.x-x,dz=p.z-z;
       if(dx*dx+dz*dz<1.72**2)F.bump(dx,dz,15,8)
     })
   }
   h.task(key,title,'Two toy bears have jammed the throttles. Find the track by the lounge. Hit both cars with a toy tool within nine seconds. Jump the bumpers!',cx,1,cz+rz);
   h.tasks.at(-1).route=()=>cars.find(o=>o.alive)?.center||h.world(cx,1,cz+rz);
   // A pair of chequered flags in the infield.
   for(let i=0;i<2;i++){
     let x=cx+(i?3.9:-.81),z=cz+3,side=i?-1:1;
     cyl(g,x,.224,z,.691,.29,black,14);cyl(g,x,2.08,z,.069,3.92,brass,8);
     oval(g,x,4.06,z,.147,.146,.147,gold);
     for(let j=0;j<5;j++)for(let k=0;k<3;k++)cube(g,x+(.259+.407*j)*side,3.687-.41*k,z-.16*j,.418,.414,.064,(j+k+i)%2?ivory:(i?red:black)).rotation.y=side*.369;
   }
   h.shade(cx+1.55,.108,cz+3,9,3,.36);
   yield
 }
 // A collection of pit gear. The traffic cones that line
 // her test strip lead to the jack. Spilled stacks can be scattered on foot.
 function cones(x,y,z,c=red){
   const q=new T.Group();
   roundBox(q,0,.121,0,1.29,.239,1.29,c,.087);
   for(const [a,b,color] of [[.21,.61,c],[.61,.93,ivory],[.93,1.47,c]])
     cyl(q,0,(a+b)*.5,0,.58-b*.31,b-a,color,12,.58-a*.31);
   cyl(q,0,1.479,0,.083,.02,rubber,8);
   return F.prop(x,y,z,q,{r:.71,cy:.69,touch:true,color:c,angle:.17*sin(x)})
 }
 function wheels(x,y,z,n,c){
   const q=new T.Group();
   for(let j=0;j<n;j++){
     let a=.32+j*.645;
     hoop(q,0,a,0,.801,.322,rubber,pi/2);
     hoop(q,0,a+.253,0,.95,.051,j%2?ivory:c,pi/2);
     cyl(q,0,a,0,.542,.563,0x485069,14);
     cyl(q,0,a+.306,0,.247,.088,c,8);
   }
   F.prop(x,y,z,q,{r:1.071,cy:.326*n,color:c,touch:true,points:55})
 }
 for(let j=0;j<4;j++)cones(-56+j*5,.018,73+.63*sin(j*1.74));
 for(let [x,z,n] of [[-55,58,2],[-52.6,58,3],[-53.7,55.74,1],[-56,-51,3],[-56,-54,2],[-53,-52,1]])wheels(x,.058,z,n,gold);
 for(let j=0;j<5;j++)cones(-80+j*4,.08,-42+sin(j*.9),j%2?gold:red);
 yield;
 // The tyre test on the clear floor at the front of the workshop.
 // Elastic stops at the two ends send a grooved wheel back down
 // the strip. It can be jumped, dodged or knocked off its axle.
 {
   const z=-33,cx=-91,rx=28;
   for(let s of sides){
     const x=cx+31.04*s;
     tile(cx,.092,z+1.3*s,60.1,.203,gold);
     for(let k=0;k<2;k++){
       tile(x-4.2*s,.114,z+.426*(k?1:-1),1.42,.25,ivory,s*(k?-.62:.62));
       tile(x-6.4*s,.114,z+.426*(k?1:-1),1.42,.25,ivory,s*(k?-.62:.62));
     }
     roundBox(g,x,.915,z,2.11,1.77,3.64,teal,.227);
     roundBox(g,x-1.233*s,.942,z,.53,1.436,3.14,rubber,.158);
     for(let j=-1;j<=1;j++)cube(g,x,1.812,z+j*.912,1.38,.049,.41,gold).rotation.y=.48;
     h.box(x,.853,z,2.106,1.706,3.64)
   }
   const q=new T.Group();
   hoop(q,0,0,0,1.006,.392,rubber);
   for(let s of sides){
     hoop(q,0,0,s*.297,1,.089,gold);
     cyl(q,0,0,.213*s,.288,.153,brass,10).rotation.x=pi*.5
   }
   for(let j=0;j<4;j++)cube(q,0,0,0,1.77,.127,.33,ivory).rotation.z=j*pi*.25;
   cyl(q,0,0,0,.266,.731,red,12).rotation.x=pi*.5;
   const wheel=F.prop(cx,.101,z,q,{r:1.271,cy:1.393,color:gold,points:80,respawn:13});
   wheel.obj.children[0].position.y=1.393;
   let a=0;
   h.tick((dt,t,p)=>{
     if(!wheel.alive||p.y>44||p.z< -126)return;
     a+=dt*.78;
     const x=cx+rx*sin(a);
     wheel.move(x,.089,z);
     wheel.obj.children[0].rotation.z=-(x-cx)/1.398;
     if(abs(p.z-z)<1&&abs(p.x-x)<1.76&&p.y<2.38)F.bump(cos(a),.53,12,6)
   })
 }
 yield;
 // Elsie's skittles. A seam on a scrap of felt points at the middle
 // spindle. Strike the yarn as it passes the middle mark. The impact travels
 // from row to row; missing never consumes the ball or the challenge.
 {
   const x0=59,z0=40,y=52.18,n=6,key='skittles38',title='A ball of trouble';
   const skein=q=>{
     oval(q,0,0,0,1.33,1.33,1.33,0xd54b53);
     for(let i=-3;i<=3;i++){
       let m=hoop(q,i*.171,-i*.084,0,Math.sqrt(1.31**2-(i*.191)**2),.081,i%2?pink:0xf99d82);
       m.rotation.set(.17,pi/2,-.46,'ZYX')
     }
     for(let i=-2;i<=2;i++){
       let m=hoop(q,i*.134,i*.147,0,Math.sqrt(1.363**2-(i*.199)**2),.082,i%2?red:0xf77a75);
       m.rotation.set(0,pi/2,.84,'ZYX')
     }
     return q
   };
   // A long tape with printed measuring marks and a pair of chevrons.
   tile(81.5,52.119,z0,51,11.4,plum);
   tile(81.5,52.143,z0,50.59,10.92,0x337b78);
   for(let s of sides){
     for(let j=0;j<45;j++){
       const v=j%4===0?.82:.34;
       tile(61+j,52.171,z0+s*(5.29-v*.5),.122,v,j%4===0?gold:ivory)
     }
     for(let x=65;x<91;x+=9)tile(x,52.174,z0+s*.68,1.89,.39,ivory,s*.78);
     tile(60.9,52.173,z0+s*3.33,.28,3.64,gold)
   }
   const holder=skein(new T.Group());
   const rolling=made(skein(new T.Group()),x0,y+1.45,z0);
   rolling.visible=false;
   let pins=[],shot=-1,zz=z0,tally=0,spare=0,left=true;
   const yarn=F.prop(x0,y,z0,holder,{r:1.426,cy:1.45,color:pink,points:0,respawn:4.25,onHit:o=>{
     left=false;shot=time;zz=o.obj.position.z;tally=0;spare=0;
     for(const p of pins){
       p.delay=0;p.hitByBall=false;
       // A fresh rack belongs to this throw, even after free shooting.
       p.target.until=0;p.target.alive=true;p.target.state=0
     }
     sfx('pad')
   }});
   yarn.obj.children[0].position.y=1.449;
   for(let row=0;row<3;row++)for(let j=0;j<=row;j++){
     const x=96+3.09*row,z=z0+(j-row*.5)*3.41,c=[gold,red,mint,blue,pink,plum][pins.length],q=new T.Group();
     for(let v of [.105,1.612]){
       cyl(q,0,v,0,.84,.2,wood,16);
       cyl(q,0,v+.106,0,.72,.047,ivory,16)
     }
     cyl(q,0,.864,0,.69,1.33,c,18);
     for(let k=0;k<5;k++)cyl(q,0,.367+.242*k,0,.717,.041,ivory,14);
     oval(q,0,2.07,0,.615,.52,.573,c);
     for(let s of sides){
       oval(q,.02,2.437,s*.431,.21,.218,.183,c);
       oval(q,-.508,2.162,s*.212,.065,.087,.068,black)
     }
     oval(q,-.58,2.026,0,.148,.121,.22,ivory);oval(q,-.705,2.066,0,.066,.062,.07,black);
     const pin={x,z,c,hitByBall:false,delay:0,row};
     pin.target=F.prop(x,y,z,q,{r:.99,cy:1.18,color:c,points:35,respawn:4.25,onHit:o=>{
        if(shot>0)o.until=shot+4.25
     }});
     pins.push(pin)
   }
   h.task(key,title,'In the Sewing loft, six little spools are playing skittles. Run into the yarn when it lines up with the gold bear. Clear the rack in one roll.',x0,53,z0);
   h.tick((dt,t,p)=>{
     if(abs(p.x-x0)>2.14||abs(p.z-z0)>6.55||abs(p.y-52)>3.73)left=true;
     if(shot<0){
       const delta=4.18*sin(t*1.62);
       yarn.move(x0,y,z0+delta);
       yarn.obj.children[0].rotation.x=delta/1.45;
       if(left&&abs(p.y-53)<2.14&&(p.x-x0)**2+(p.z-z0-delta)**2<1.81**2)yarn.hit();
       return
     }
     const u=t-shot,dx=Math.min(u*22,46);
     rolling.visible=u<2.24;
     rolling.position.set(x0+dx,y+1.45+.14*abs(sin(7*dx)),zz);
     rolling.rotation.z=-dx/1.45;
     if(u>=2.09&&!spare){spare=1;F.fx(x0+dx,y+1.4,zz,pink,15);rolling.visible=false}
     if(spare)rolling.visible=false;
     for(let a of pins){
       if(!a.target.alive)continue;
       if(!(a.delay&&a.delay<=t)&&((x0+dx-a.x)**2+(zz-a.z)**2>2.16**2||spare))continue;
       a.hitByBall=true;
       if(a.target.hit()){
         ++tally;
         for(let b of pins)if(a.row+1===b.row&&abs(a.z-b.z)<2&&!b.delay)b.delay=t+.106;
         if(tally===n&&!h.win(key,title,685))F.fx(a.x,y+1,a.z,gold,20)
       }
     }
     if(u>4.25){shot=-1;yarn.move(x0,y,z0+4.18*sin(t*1.62));rolling.visible=false}
   })
 }
 yield;
 // Elsie's falling dominoes have cream pips. Hitting
 // one actually tips the tiles in front of it, then the little bell rings.
 {
   const chain=[],sx=-72,sz=60,Y=52.139,count=13;
   let end=-1;
   for(let i=0;i<count;i++){
     const x=sx-i*2.04,z=sz+2.83*sin(i*.396),a=atan2(1.12*cos(i*.396),2.04),q=new T.Group(),c=[red,gold,teal,blue][i%4];
     roundBox(q,.245,1.49,0,.503,2.978,1.43,c,.109);
     cube(q,.506,1.47,0,.023,.047,1.25,ivory);
     for(let k=0;k<2;k++)for(let j=-1;j<=1;j++){
       if(j===0?(i+k)%2===1:(i+k)%3===0)continue;
       oval(q,.506,.77+1.41*k+.289*j,j*.303,.048,.127,.127,ivory)
     }
     const model=made(q,x,Y,z);
     model.rotation.order='YXZ';model.rotation.y=a;
     chain.push({x,z,start:0,model})
   }
   const x=sx-count*2.04-.3,z=sz+2.83*sin(count*.396);
   cyl(g,x,Y+.133,z,1.42,.263,teal,18);cyl(g,x,Y+.346,z,1.16,.163,black,18);
   oval(g,x,Y+.45,z,1.07,1.18,1.07,gold);
   cyl(g,x,Y+1.69,z,.133,.26,brass,10);
   const button=cyl(live,x,Y+1.84,z,.41,.17,red,12);
   const tip=(a,t)=>{if(a.start)return;a.start=t;end=t+6.5};
   h.action(sx+1,Y+1,sz,'Tip the dominoes',()=>tip(chain[0],time),3.64,()=>!chain[0].start);
   h.tick((dt,t,p)=>{
     if(t>end&&end>0){
       end=-1;for(let a of chain){a.start=0;a.model.rotation.z=0}
     }
     const near=p.y>51&&p.y<55.3&&p.x<-69&&p.x>-101&&abs(p.z-sz)<5;
     for(let i=0;i<count;i++){
       let a=chain[i];
       if(near&&(p.x-a.x)**2+(p.z-a.z)**2<1.12)tip(a,t);
       if(!a.start)continue;
       const u=clamp((t-a.start)/.265,0,1);
       if(a.model.rotation.z<.81&&u*u*1.38>=.81){
         if(i+1<count)tip(chain[i+1],t);
         else{F.fx(x,Y+1.8,z,gold);sfx('ivory4');button.position.y=Y+1.59}
       }
       a.model.rotation.z=u*u*1.38;
     }
     button.position.y=Math.min(Y+1.84,button.position.y+dt*.86)
   })
 }
 yield;
 // Below the telescope Elsie has connected all three foam launchers
 // to one old bicycle pump. The bases light in firing order.
 {
   const startX=94,z=-99,Y=52.12,rockets=[];
   let start=-1;
   for(let j=0;j<3;j++){
     const x=startX+j*7,c=[red,teal,blue][j],q=new T.Group();
     cyl(g,x,Y+.167,z,2.43,.33,black,16);
     cyl(g,x,Y+.398,z,2.14,.14,c,16);
     cyl(g,x,Y+.521,z,1.97,.11,ivory,16);
     cyl(g,x,Y+.61,z,1.66,.14,black,16);
     cyl(g,x,Y+.97,z,.29,.67,brass,10);
     const light=cyl(live,x,Y+.699,z,1.49,.051,flat(0xffcb43),16);
     light.visible=false;
     cyl(q,0,1.41,0,.632,2.02,ivory,16);
     cyl(q,0,2.94,0,.04,1.08,c,16,.693);
     for(let s of sides){
       cube(q,s*.727,.535,0,.411,1.02,.219,c).rotation.z=s*.34;
       cyl(q,0,1.659,s*.62,.301,.14,black,14).rotation.x=pi/2;
       cyl(q,0,1.659,s*.712,.201,.062,mint,14).rotation.x=pi/2
     }
     cyl(q,0,.314,0,.457,.511,rubber,12,.631);
     cyl(q,0,.87,0,.644,.184,gold,16);
     const rocket=F.prop(x,Y+.69,z,q,{r:1.16,cy:1.56,color:c,respawn:11,points:65});
     rockets.push({x,rocket,light});
     tile(x,Y-.021,z+3.4,2.33,.19,ivory);
     for(let a=0;a<=j;a++)tile(x+(a-j*.5)*.68,Y-.021,z+4.07,.32,.7,c);
     cyl(g,x,Y,z+1.86,.124,3.3,rubber,8).rotation.x=pi/2
   }
   cyl(g,startX+7,Y,z+3.46,.128,14.1,rubber,8).rotation.z=pi/2;
   cyl(g,startX+7,Y,z+7.33,.121,7.81,rubber,8).rotation.x=pi/2;
   const x=startX+7,zz=z+12;
   cyl(g,x,Y+.167,zz,2.57,.32,black,20);
   for(let j=0;j<3;j++)cyl(g,x,Y+.436+.209*j,zz,1.81+.12*j,.213,j%2?brass:gold,16);
   const plunger=cyl(live,x,Y+1.064,zz,2.266,.428,red,20,2.39);
   const press=()=>{
     if(start>=0||!rockets.some(a=>a.rocket.alive))return;
     start=time;F.fx(x,Y+1,zz,gold);sfx('button')
   };
   h.action(x,Y+1,zz,'Pump the rockets',press,4.1,()=>start<0&&rockets.some(a=>a.rocket.alive));
   h.tick((dt,t,p)=>{
     const near=(p.x-x)**2+(p.z-zz)**2<4.1&&p.y>=51.92&&p.y<53.25;
     if(start<0){if(near)press();return}
     plunger.position.y=Y+1.064-.313*sin(pi*clamp((t-start)*2.56,0,1));
     for(let j=0;j<3;j++){
       let {x,rocket:r,light}=rockets[j],u=(t-start-.35-j*.346)/1.94;
       light.visible=r.alive&&u>-.17&&u<.16;
       if(u>0&&u<1&&r.alive&&!r.firing){
          r.firing=true;F.fx(x,Y+1,z,gold,8);sfx('chirp:whistle')
       }
       if(u>=1)r.firing=false;
       r.move(x,Y+.69+(u>0&&u<1?u*(1-u)*(81+j*13):0),z);
       r.obj.rotation.y=clamp(u,0,1)*tau*2
     }
     if(!near&&t-start>3.35)start=-1
   })
 }
 yield;
 // A tin of jam thumbprints in the breakfast room tipped off a chair.
 // Crumbs mark the trail back to the tin.
 
 for(let j=0;j<8;j++){
   let x=55+j*3.59,z=-84+2.54*sin(j*1.33),q=new T.Group(),c=[red,plum,0xff8935][j%3];
   cyl(q,0,.18,0,.97,.33,wood,18,1.09);
   cyl(q,0,.359,0,.884,.127,0xffcd78,18,1.049);
   oval(q,0,.438,0,.64,.143,.64,c);
   oval(q,.145,.567,.221,.139,.024,.068,ivory);
   for(let k=0;k<8;k++)cyl(q,.797*cos(k*.785),.429,.797*sin(k*.785),.049,.039,wood,6);
   for(let k=0;k<4;k++)cube(g,x+1.45*cos(2.3*k+j),.149,z+1.4*sin(k*1.74+j),.158,.113,.213,0xe6994c).rotation.y=k;
   F.prop(x,.087,z,q,{r:.924,cy:.304,color:c,touch:true,points:30});
 }
 // The tin lies on its side beside the trail, lid on the floor.
 cyl(g,51,.246,-78.6,1.98,.241,teal,18);
 cyl(g,51,.39,-78.6,1.773,.093,ivory,18);
 cyl(g,51,.452,-78.6,1.494,.057,red,18);
 const tin=new T.Group();
 for(let [r,z,b,c] of [[1.931,0,2.45,red],[1.971,-1.189,.161,teal],[1.971,1.19,.161,ivory],[1.827,1.282,.025,black],[1.79,1.301,.023,wood]])
   cyl(tin,0,1.993,z,r,b,c,18).rotation.x=pi/2;
 for(let j=0;j<9;j++){
   let d=group(tin,0,1.993,0);d.rotation.z=j*tau/9;
   cube(d,0,1.927,0,.67,.096,.67,ivory).rotation.y=.78
 }
 F.prop(48,.029,-74.3,tin,{r:1.95,cy:1.912,color:red,angle:2.37,points:80});
 yield;
 // Sunroom. The small clockbirds follow the big ones in their cage.
 // Each has its own spring axle, bobbing beak.
 for(let i=0;i<3;i++){
   let q=new T.Group(),c=[gold,0xf68e37,0x40baa6][i];
   oval(q,0,.767,-.17,.72,.653,1.074,c);
   oval(q,0,1.546,.54,.663,.626,.642,c);
   oval(q,0,1.455,1.067,.398,.14,.371,red);
   for(let s of sides){
     oval(q,.549*s,1.628,.741,.124,.132,.124,black);
     oval(q,.654*s,.83,-.136,.155,.385,.627,ivory).rotation.x=.26;
     for(let k of sides)cyl(q,s*.596,.289,k*.621-.178,.283,.146,teal,10).rotation.z=pi/2
   }
   const bird=F.prop(59,.088,66,q,{r:.994,cy:.916,points:65,touch:true,color:c});
   h.tick((dt,t,p)=>{
     let a=t*.83+i*.62;
     bird.move(59+9.51*sin(a),.094+.067*abs(sin(t*12+i)),64+4.61*cos(a));
     bird.obj.rotation.y=atan2(9.51*cos(a),-4.61*sin(a));
     bird.obj.rotation.z=.102*sin(12*t+i)
   })
 }
}

// No. 26. Jules's Sunday airfield is made of breakfast cartons, folded post
// and wood offcuts. Only the toys know what the luggage really contains.
function* floorAir38(h,F){
 const {g,live,tick,task,action,win,get,toast}=h,{prop,fx,bump}=F;
 const navy=0x193451,ink=0x402f3b,blue=0x2876aa,mint=0x2cae98,red=0xe5493c,
 gold=0xffbf32,ivory=0xffefc6,white=0xfffbf2,wood=0xbd683d,plum=0x845487,
 pair=[-1,1],paints=[red,blue,gold,mint],q=()=>new T.Group(),B=cube,C=cyl,S=roundBox;
 function egg(o,x,y,z,w,a,d,k){
    let m=mesh(o,unit27(14,10),k,x,y,z);m.scale.set(w,a,d);return m
 }
 const fit=(o,x,y,z)=>{const m=batch(o);live.add(m);m.position.set(x,y,z);return m};
 const base=(x,y,z,w,d,a=.55)=>h.shade(x,y,z,w,d,a);
 const bottom=(p,y)=>p.y>y-.8&&p.y<y+1.68;
 const close=(p,x,z,r)=>abs(p.x-x)<r&&abs(p.z-z)<r&&(p.x-x)**2+(p.z-z)**2<r*r;
 function wheel(o,x,y,z,r){
   C(o,x,y,z,r,.22,navy,16).rotation.z=pi/2;
   C(o,x,y,z,r*.53,.25,gold,14).rotation.z=pi/2
 }
 function stripe(o,x,y,z,l,k){
   B(o,x,y,z,l,.055,.16,k).rotation.y=.53
 }
 function post(o,x,y,z,k){
   B(o,x,y,z,2.15,.115,1.43,white);
   for(let j=-3;j<4;j++)for(const s of pair)stripe(o,x+j*.275,y+.067,z+.58*s,.23,j%2?red:blue);
   B(o,x+.64,y+.071,z-.17,.48,.049,.42,k);
   B(o,x+.64,y+.11,z-.17,.19,.041,.19,ivory).rotation.y=.785;
   for(let j=0;j<2;j++)B(o,x-.33,y+.071,z-.14+j*.27,.97-j*.18,.052,.095,navy)
 }
 function parcel(o,x,y,z,k){
   S(o,x,y+.57,z,1.8,1.14,1.26,k,.086);
   B(o,x-.37,y+.57,z,.163,1.184,1.292,ivory);
   B(o,x,y+.57,z+.1,1.847,1.168,.121,ivory);
   B(o,x+.39,y+1.168,z-.247,.39,.124,.36,red).rotation.y=.2
 }
 function block(o,x,y,z,k){
   S(o,x,y+.656,z,1.31,1.31,1.31,k,.092);
   for(const s of pair){
    B(o,x,y+.66,z+.66*s,.865,.865,.033,ivory);
    B(o,x,y+.66,z+.69*s,.429,.429,.041,k).rotation.z=.785
   }
   C(o,x,y+1.319,z,.38,.048,ivory,12)
 }
 function blockyard(x,y,z,n,dy=1){
    for(let j=0;j<n;j++){
      const o=q(),k=paints[(j+n)%4],cnt=j===1?3:j%2+1;
      for(let l=0;l<cnt;l++)block(o,0,l*1.322,0,paints[(j+l+n)%4]);
      prop(x+j*1.56,y,z+dy*sin(j*.93),o,{r:1.04,cy:cnt*.645,color:k,points:45*cnt,angle:j*.089,touch:true})
    }
 }
 // Finch's post yard. A pull-back engine and three wagons on a crayon oval.
 // Coupling at equal distances on each straight and each semicircle avoids
 // wagons cutting the corner into one another. Loosen a bag, THEN catch it.
 {
  const x=93,z=63,y=.137,r=8,L=23,loop=L*2+tau*r;
  function track(s){
   let n=(s%loop+loop)%loop,a=pi*.5;
   if(n<L)return [x-L/2+n,z-r,a];
   n-=L;
   if(n<pi*r)return [x+L/2+r*sin(n/r),z-r*cos(n/r),a-n/r];
   n-=pi*r;
   if(n<L)return [x+L/2-n,z+r,-a];
   n-=L;return [x-L/2-r*sin(n/r),z+r*cos(n/r),-a-n/r]
  }
  // Paper tape laid on top of the rug. The dotted line follows each semicircle.
  for(let i=0;i<50;i++){
   const [X,Z,A]=track(loop*i/50);
   B(g,X,y+.02,Z,.31,.038,1.37,i%5===0?red:ivory).rotation.y=A
  }
  let train,cars=[],drops=[],origin=time;
  for(let i=0;i<=3;i++){
   let k=[blue,red,mint,gold][i],o=q();
   S(o,0,.77,0,2.26,.57,3.25,k,.16);
   B(o,0,.54,-1.958,.32,.22,.85,ink);
   for(let d of pair)for(let s of pair)wheel(o,s*1.03,.47,d*.98,.48);
   if(!i){
    S(o,0,1.336,.12,1.93,.65,2.87,blue,.15);
    S(o,0,1.993,-.64,1.81,1.51,1.6,ivory,.16);
    S(o,0,2.172,-.62,1.89,.83,1.64,navy,.1);
    S(o,0,2.742,-.61,2.26,.235,1.97,gold,.1);
    C(o,0,1.981,1,.29,.88,navy,14,.21);C(o,0,2.43,1,.37,.19,red,14);
    C(o,0,1.35,1.61,.35,.23,gold,16).rotation.x=pi/2;
    C(o,0,1.35,1.745,.25,.132,white,16).rotation.x=pi/2;
    train=fit(o,x,y,z)
   }else{
    for(let s of pair)B(o,s*.979,1.34,0,.19,.78,3.11,k);
    parcel(o,0,1.073,-.64,wood);parcel(o,0,1.073,.65,k);
    post(o,0,2.302,0,k);
    const env=q();post(env,0,0,0,k);
    for(let s of pair){
     egg(env,s*1.223,.03,0,.58,.083,.35,k).rotation.z=s*.5;
     egg(env,s*1.221,.02,.25,.47,.068,.227,ivory).rotation.z=s*.27
    }
    const slip=fit(env,x,y,z);slip.visible=false;
    const letter={i,k,slip,since:-100};drops.push(letter);
    cars.push(prop(x,y,z,o,{r:1.56,cy:1.253,color:k,points:85,respawn:13,onHit:t=>{
      const pos=t.obj.position;letter.since=time;letter.x=pos.x;letter.z=pos.z;slip.position.set(pos.x,2.36,pos.z);slip.visible=true;
      if(!get('stamps38')&&!get('stamp38'+i))toast('Loose post','Catch the winged envelope before it flies away!')
    }}))
   }
  }
  const count=()=>drops.filter(d=>get('stamp38'+d.i)).length;
  task('stamps38','Return to sender',()=>('Blast the red, green and yellow mail wagons in Dispatch. Run through each winged letter before it escapes. '+count()+' of 3 rescued.'),x,1,z);
  const lead=h.tasks[h.tasks.length-1];
  lead.route=()=>{
    const d=drops.find(d=>d.slip.visible&&!get('stamp38'+d.i))||drops.find(d=>!get('stamp38'+d.i));
    return !d?lead.p:d.slip.visible?h.world(d.slip.position.x,1,d.slip.position.z):cars[d.i-1].center
  };
  tick((dt,t,p)=>{
   let dist=(t-origin)*10.8,near=abs(p.y)<37&&close(p,x,z,124);
   train.visible=near;
   for(let i=0;i<4;i++){
    let [X,Z,A]=track(dist-3.95*i),m=i?cars[i-1].obj:train;
    if(i)cars[i-1].move(X,y,Z);else train.position.set(X,y,Z);
    m.rotation.y=A;
    if((!i||cars[i-1].alive)&&bottom(p,y)&&close(p,X,Z,1.69))bump(sin(A),cos(A),12,8)
   }
   for(const d of drops){
    const a=t-d.since;
    if(a>11){d.slip.visible=false;continue}
    const f=min(1,a/.88),X=d.x+(x-d.x)*.34*f,Z=d.z+(z-d.z)*.54*f;
    d.slip.visible=near;
    d.slip.position.set(X,2.364-1.25*f+2.86*sin(f*pi)+.22*sin(5*a)+max(0,a-10)*4,Z);
    d.slip.rotation.set(.31+.23*sin(7*a),a*1.64,.26*cos(a*3));
    if(abs(p.y+.86-d.slip.position.y)<2.16&&close(p,X,Z,2.57)){
      d.slip.visible=false;d.since=-100;fx(X,1,Z,d.k);point(65);
      if(!get('stamp38'+d.i)){
       h.set('stamp38'+d.i);
       if(count()===3)win('stamps38','Return to sender',525);
       else{save();toast('Winged mail',count()+' of 3 rescued. Try another wagon colour.')}
      }
    }
   }
  });
  for(let j=0;j<4;j++){
   let m=q();parcel(m,0,0,0,[blue,wood,gold,mint][j]);
   if(j%2)post(m,0,1.29,0,red);
   prop(49.9+3.08*j,.04,91+1.43*cos(j),m,{r:1.13,cy:.78,angle:.4*j,color:wood,touch:true})
  }
 }
 yield;
 // The kitchen spill. A crank-driven gull raids the last slice.
 // Feet and wings work from the drive cycle, the brass key from wheel speed.
 {
   const o=q(),v=q();
   egg(o,0,1.1,0,1.14,.954,1.42,ivory);
   egg(o,0,2.17,.86,.901,.887,.863,white);
   egg(o,0,1.97,1.73,.407,.227,.638,gold);
   for(const s of pair){
    egg(o,s*.479,2.26,1.529,.141,.178,.137,navy);
    egg(o,s*.494,2.312,1.638,.046,.059,.047,white);
    wheel(o,s*.69,.337,.013,.341);
    S(o,s*.698,.119,.443,.61,.173,.82,gold,.083);
    egg(v,s*.267,1.17,0,.436,.353,.136,gold);
    egg(v,s*.267,1.17,.009,.216,.193,.161,navy)
   }
   C(v,0,.53,0,.124,1.039,wood);
   // A bit of crust in its bill.
   S(o,.14,1.94,2.193,.789,.411,.525,wood,.126);
   S(o,.14,1.95,2.224,.683,.433,.473,gold,.096);
   const gull=fit(o,-98,.04,-37),key=fit(v,0,0,0);gull.add(key);key.position.set(0,1.716,-.72);
   const wings=pair.map(s=>{
    let m=q();egg(m,s*.666,.026,0,1.06,.206,.736,white);
    egg(m,s*1.441,.059,-.117,.478,.144,.525,navy);
    const w=fit(m,0,0,0);gull.add(w);w.position.set(s*.761,1.406,0);return w
   });
   base(-98,.046,-37,5,4); // static shade is batched, so leave it under the spill
   S(g,-98,.124,-37,2.44,.216,2.04,wood,.105).rotation.y=.23;
   S(g,-98,.223,-37,2.172,.136,1.826,0xffda8a,.065).rotation.y=.23;
   B(g,-98,.326,-37,.82,.161,.78,gold).rotation.y=.62;
   let reverse=1,phase=0,drowsy=-1;
   action(-98,.61,-37,'Offer the gull some toast',()=>{
    drowsy=time+6;reverse=-reverse;toast('Breakfast break','Six seconds before the gull changes direction!')
   },4.35,()=>time>drowsy);
   tick((dt,t,p)=>{
    let slow=t<drowsy;
    if(!slow)phase+=dt*.986*reverse;
    const X=-98+21*sin(phase),Z=-37+9*cos(phase);
    gull.visible=abs(p.y)<48&&close(p,X,Z,133);
    if(!gull.visible)return;
    gull.position.set(X,.066+abs(sin(phase*9))*.117,Z);
    gull.rotation.y=atan2(21*cos(phase)*(slow?-reverse:reverse),-9*sin(phase)*(slow?-reverse:reverse));
    gull.rotation.x=slow?.26+.08*sin(t*7):0;
    key.rotation.y=phase*7;
    wings.forEach((w,i)=>w.rotation.z=pair[i]*(.22+.48*sin(phase*11)));
    if(!slow&&bottom(p,0)&&close(p,X,Z,2.071))bump(p.x-X,p.z-Z,13,9)
   });
   for(let j=0;j<9;j++){
    let a=j*2.4,rr=3.7+.58*j;
    for(let n=0;n<3;n++)egg(g,-98+rr*sin(a)+n*.32,.137,-37+rr*cos(a+n*.03),.157,.122,.179,n?gold:wood)
   }
   function jam(k){
    const m=q();C(m,0,.707,0,.619,1.41,k,16,.654);
    C(m,0,.692,0,.661,.68,ivory,16);C(m,0,1.255,0,.546,.512,k,16);
    C(m,0,1.527,0,.641,.245,red,20);C(m,0,1.662,0,.461,.047,ivory,16);
    for(let s of pair){
     egg(m,0,.667,s*.649,.217,.247,.052,k);
     egg(m,-.115,.924,s*.646,.126,.063,.048,mint)
    }
    return m
   }
   // Stacked jam pots topple together. Keep the two rows independently replayable.
   for(let row=0;row<2;row++){
    const tins=[],X=-125+8*row,Z=-53+row*3;
    let start=-100;
    for(let j=0;j<3;j++){
     let k=[red,plum,0xe67921][j],m=jam(k);if(j===1){const lid=jam(red);m.add(lid);lid.position.y=1.69}
     tins.push(prop(X+j*1.507,.041,Z+.52*j,m,{r:.882,cy:j===1?1.36:.825,color:k,points:53,touch:true,onHit:()=>{if(time>start+1)start=time}}))
    }
    tick((dt,t)=>{if(t<start+.98)for(let j=0;j<tins.length;j++)if(t>start+.13*(j+1))tins[j].hit()})
   }
 }
 yield;
 // The Cloud bedroom. A paper dart on an elastic launcher, hand coloured
 // on the folds. Time the pivot. The plane has to get through the ring
 // before it can knock out Jules's little skyline.
 {
  const z=47,x=-129,y=52.057,cx=-104,cy=56.45;
  const face=(o,verts,k)=>{
    const a=new T.BufferGeometry();
    a.setAttribute('position',new T.Float32BufferAttribute(verts.flat(),3));
    a.setIndex([0,1,2,3,4,5]);a.computeVertexNormals();mesh(o,a,k,0,0,0)
  };
  const wing=q();
  function fold(a,b,c,k){
    face(wing,[a,b,c,c,b,a],k)
  }
  for(let s of pair){
   let nose=[2.638,0,0],spine=[-1.917,-.744,0],root=[-2.23,.029,s*.343],tip=[-1.86,.329,s*2.37],band=[-1.99,.22,s*1.731];
   fold(nose,spine,root,s>0?ivory:0xd4e8ee);fold(nose,root,band,white);fold(nose,band,tip,s>0?red:blue)
  }
  const dart=fit(wing,x,y+1.47,z),rig=q();
  C(g,x,y+.25,z,2.98,.478,navy,28);C(g,x,y+.559,z,2.61,.171,gold,28);
  for(let s of pair){
   B(rig,.27,0,s*.526,6.34,.41,.276,wood);
   B(rig,1.615,.172,s*.529,.41,.38,.361,gold);
   B(rig,-2.307,.337,s*.526,.512,.864,.417,red);
   B(rig,-2.202,.631,s*.35,.167,.148,.64,navy)
  }
  C(rig,0,-.09,0,2.473,.312,red,24);
  const pivot=fit(rig,x,y+.883,z);
  const line=q();
  for(let j=0;j<8;j++)B(line,4.54+2.34*j,0,0,1.15,.053,.31,ivory);
  for(const s of pair)B(line,21.66,0,s*.624,1.86,.068,.351,gold).rotation.y=s*.682;
  const pointer=fit(line,x,52.189,z);
  for(let s of pair){
   const Z=z+s*3.32;
   C(g,cx,52.39,Z,.91,.531,navy,16);
   C(g,cx,54.43,Z,.16,3.894,wood,12);
   for(let j=0;j<4;j++)C(g,cx,52.87+.92*j,Z,.185,.42,ivory,12)
  }
  mesh(g,new T.TorusGeometry(3.27,.242,8,36),gold,cx,cy,z).rotation.y=pi/2;
  for(let j=0;j<12;j++)egg(g,cx,cy+3.265*sin(j*tau/12),z+3.265*cos(j*tau/12),.357,.337,.337,j%2?red:white);
  const towers=[];
  for(let j=-2;j<=2;j++){
   let a=q();
   for(let d=0;d<3-abs(j);d++)block(a,0,d*1.335,0,paints[(j+d+4)%4]);
   const y=1.33*(3-abs(j));C(a,0,y+.697,0,.08,1.364,ink,8);B(a,0,y+1.117,.479,.16,.52,.923,red);
   towers.push(prop(-90,52.135,z+1.7*j,a,{r:1.2,cy:y*.64,color:paints[(j+4)%4],points:55,touch:true,respawn:14}))
  }
  // A green sight occurs when there is room for both wingtips. Hits are
  // resolved against the actual aim at release, never the frame rate.
  let since=-100,angle=0,scored=false,valid=false;
  const eye=q();
  for(let s of pair){
   C(g,x-2.295,y+.355,z+s*1.935,.624,.608,navy,20);
   egg(g,x-2.295,y+.623,z+s*1.935,.501,.431,.501,blue);
   egg(eye,-2.295,.623,s*1.935,.553,.486,.553,flat(0x65ffc0))
  }
  for(let s of pair)C(eye,25,4.4,s*3.32,.451,.88,flat(0x65ffc0),16);
  const marker=fit(eye,x,y,z);
  base(x,y,z,10,10);for(let s of pair)base(cx,52.104,z+s*3.33,4,4);
  task('gull38','Thread the sky','In the Cloud bedroom, watch the pivot on the red launcher. Send a paper dart through the brass hoop as the light turns green.',x,53,z);
  action(x,53,z,'Launch a paper dart',()=>{
    since=time;scored=false;valid=abs(Math.tan(angle)*(cx-x))<1.52;fx(x,y+1.24,z,white,6)
  },5.19,()=>time>since+2.04);
  tick((dt,t,p)=>{
    const a=t-since,wait=a>2.04;
    if(wait)angle=.304*sin(t*1.47);
    const green=abs(Math.tan(angle)*(cx-x))<1.52;
    pivot.rotation.y=pointer.rotation.y=dart.rotation.y=angle;
    marker.visible=green&&wait&&abs(p.y-y)<48;pointer.visible=wait&&abs(p.y-y)<48;
    const u=wait?0:min(1,a/(valid?1.37:.881)),D=valid?39:25;
    dart.visible=abs(p.y-y)<48&&u<1;
    dart.position.set(x+u*D,y+1.535+3.161*sin(pi*u*D/39),z-u*D*Math.tan(angle));
    dart.rotation.z=.214*cos(pi*u*D/39);
    if(!wait&&u>=1&&!scored){
     scored=true;
     if(valid){
       fx(-90,54,z,gold,19);for(let o of towers)o.hit();
       if(!win('gull38','Thread the sky',440))toast('Perfect landing','Right through the brass ring!')
     } else{
       fx(cx,cy,dart.position.z,white);toast('Off course','Launch as the sight turns green.')
     }
    }
  });
  blockyard(-127,52.054,51,5,.45);blockyard(-70,52.048,85,5,.96);
 }
 yield;
 // The lounge and the library. Two child-made domino trails, one a
 // sequence of piano notes, the other a row of miniature atlas spines.
 // Impacts propagate in both directions, even from the middle.
 function trail(x,y,z,n,book){
   let line=[],start=-100,origin;
   for(let j=0;j<n;j++){
    let X=x+j*1.889,Z=z+2.17*sin(j*.432),m=q(),k=book?paints[j%4]:j%2?navy:white;
    S(m,0,1.194,0,.584,2.39,1.476,k,.069);
    if(book){
      B(m,0,1.225,.733,.38,.749,.08,ivory);
      B(m,0,1.2,-.046,.614,2.12,1.288,ivory);
      for(let Y of [.33,2.019])B(m,0,Y,.765,.543,.115,.095,gold)
    }else{
      for(let s of pair){
        const col=s>0?gold:red;
        B(m,.299*s,1.53,.141,.048,.873,.099,col);
        egg(m,.311*s,1.107,-.059,.049,.191,.254,col)
      }
      B(m,0,.564,.738,.47,.27,.063,j%2?white:red);
    }
    const d=prop(X,y,Z,m,{r:.984,cy:1.23,color:k,touch:true,points:26,respawn:19,onHit:()=>{
     if(time>start+3){origin=j;start=time}
    }});
    line.push(d)
   }
   tick((dt,t)=>{
      const a=t-start;
      if(a>4)return;
      for(let j=0;j<n;j++){
       const o=line[j],u=(a-.118*abs(j-origin))/.235;
       if(j===origin||u<=0||!o.alive)continue;
       o.obj.rotation.z=Math.sign(origin-j)*min(u,1)*1.416;
       if(u>1){o.hit();o.obj.rotation.z=0}
      }
   });
 }
 trail(-116,.048,33,11,false);
 trail(-114,52.045,-40,14,true);
 blockyard(-105,.041,21,4,.49);
 // A small toy grandstand by the sofas, on the side facing the piano.
 for(let j=0;j<3;j++){
  let m=q(),k=paints[j];S(m,0,.631,0,1.97,.865,3.47,k,.229);
  S(m,0,1.33,-.36,1.803,.96,2.127,k,.17);
  B(m,0,1.392,-.325,1.839,.581,1.918,navy);B(m,0,1.404,-.348,1.889,.73,.19,k);
  for(let s of pair)for(let d of pair)wheel(m,s*.963,.369,d*1.117,.373);
  for(let s of pair)egg(m,s*.632,.73,1.713,.228,.201,.116,ivory);
  prop(-114-j*3.4,.051,45+2.31*sin(j),m,{angle:-.51+j*.39,r:1.42,cy:1.094,touch:true,color:k,points:65})
 }
 yield;
 // A split fruit crate close to the citrus trees. One loose orange
 // gives the others a shove. Rolling fruit bumps the toy until it stops.
 {
  const x=105,z=-34;
  for(let s of pair){
   for(let j=0;j<3;j++)B(g,x+4*s,.45+.89*j,z,.341,.64,5.129,wood);
   for(let d of pair)B(g,x+s*3.66,1.273,z+2.37*d,.39,2.52,.49,wood);
   if(s===1)for(let j=0;j<3;j++)B(g,x,.45+.89*j,z+2.663,8.329,.64,.29,j===1?gold:wood)
  }
  B(g,x,.18,z,7.77,.35,4.94,wood);h.box(x,1.282,z,8.16,2.56,5.49);base(x,.048,z,15,10);
  for(let j=0;j<6;j++)egg(g,x+(j%3-1)*2.16,1.318,z+1.07*(j%2?1:-1),1,1.017,.978,0xfa8116);
  let since=-50;
  action(x,1.48,z-2.54,'Tip the oranges',()=>{since=time;fx(x,1,z,gold,7)},5.8,()=>time>since+6);
  const balls=[];
  for(let j=0;j<6;j++){
    const m=q(),k=j%2?0xff9a18:0xef720e;
    egg(m,0,0,0,.874,.892,.888,k);C(m,0,.914,0,.074,.261,wood,8);
    egg(m,.296,1,0,.353,.076,.184,mint).rotation.z=.37;
    balls.push(prop(x+j-3,1,z,m,{r:1.03,cy:.053,color:k,respawn:8,onHit:()=>{if(time>since+6)since=time}}))
  }
  tick((dt,t,p)=>{
    const a=t-since;
    balls.forEach((o,j)=>{
     let u=clamp((a-j*.135)/(1.91+.2*(j%3)),0,1),f=1-(1-u)**2;
     if(a>4.58)f=1-clamp((a-4.58)/1.38,0,1);
     const X=x+(j-2.5)*1.81*(1+f*1.54),Z=z-4.354-f*(14.5+6.179*(j%3))-.77*cos(j*1.41);
     o.move(X,.935+(f&&u<1?.71*abs(sin(10*u))*(1-u):0),Z);o.obj.rotation.x=-f*17;
     if(o.alive&&f>0&&u<.861&&bottom(p,0)&&close(p,X,Z,1.528))bump((j-2.5)*.273,-1,10,7)
    })
  })
 }
 yield;
 // A crosswind test fan in Weather. Anemometer streamers point the way.
 // Shoot or bump the pinwheels to take them out of the gust.
 {
  const x=137,y=52.048,z=-61,blade=q();
  S(g,x,y+.369,z,5.67,.681,6.57,navy,.26);C(g,x,y+2,z,.56,3.51,red,16);
  C(g,x,y+4.11,z,3.48,2.52,mint,32).rotation.z=pi/2;
  C(g,x-1.28,y+4.11,z,3.247,.117,navy,32).rotation.z=pi/2;
  for(let j=0;j<5;j++){
   let a=j*tau/5;egg(blade,0,1.761*cos(a),1.761*sin(a),.24,1.413,.591,white).rotation.x=a+.372
  }
  for(let j=0;j<8;j++)rod12(g,[x-2.33,y+4.11,z],[x-1.965,y+4.11+3.369*cos(j*pi/4),z+3.369*sin(j*pi/4)],.065,gold);
  for(let j of [1.25,2.33,3.38])mesh(g,new T.TorusGeometry(j,.069,5,32),gold,x-1.978,y+4.11,z).rotation.y=pi/2;
  const propeller=fit(blade,x-1.649,y+4.11,z);
  egg(g,x-2.245,y+4.11,z,.485,.84,.84,red);
  C(g,x,y+.775,z+2.49,.419,.369,red,16);
  base(x,y,z,10,11);h.box(x,y+3.9,z,3.99,7.81,6.36);
  let off=-100;
  action(x-2.75,y+1.5,z+2.49,'Pause the test fan',()=>{off=time+8;toast('Calm air','The timer winds down for eight seconds.')},5,()=>time>off);
  const winds=q();
  for(let j=0;j<6;j++)S(winds,-2*j,.951+.862*(j%3),1.37*sin(j*3.927),1.85,.094,.101,ivory,.035);
  const gust=fit(winds,x-3,y,z);
  tick((dt,t,p)=>{
   let run=t>off;
   propeller.visible=abs(p.y-y)<48;
   if(run)propeller.rotation.x+=dt*15;
   gust.visible=run&&propeller.visible;
   gust.position.x=x-3.14-(t*13)%4.6;
   if(run&&p.x>x-19&&p.x<x-2.99&&abs(p.z-z)<3&&bottom(p,y))bump(-1,0,14,8)
  });
  for(let j=0;j<5;j++){
   let o=q(),k=paints[j%4];C(o,0,.139,0,.731,.271,k,12);C(o,0,1.315,0,.092,2.49,wood,8);
   for(let i=0;i<4;i++){
    const a=i*pi/2;egg(o,-.178,2.365+.583*cos(a),.583*sin(a),.143,.605,.279,i%2?k:gold).rotation.x=a+.39
   }
   egg(o,-.405,2.365,0,.19,.19,.19,navy);
   prop(113.8+4.13*j,52.061,-66.344+.78*cos(j),o,{r:1.182,cy:1.76,touch:true,color:k,points:55})
  }
 }
 // Hangar practice. Wheels escape their chocks and roll across the strip.
 // The strobe track is a separate race and stays open to the biplane.
 {
  for(let j=0;j<7;j++){
    const o=q(),k=j%2?gold:red;
    S(o,0,.142,0,1.42,.262,1.42,navy,.064);C(o,0,1.121,0,.139,1.791,k,16,.586);
    C(o,0,1.267,0,.286,.369,white,16,.378);
    prop(82.1+j*.6,52.045,48+j*4.83,o,{r:.874,cy:1.045,color:k,touch:true,points:45})
  }
  for(let j=0;j<2;j++){
   const o=q();
   mesh(o,new T.TorusGeometry(.941,.356,9,24),navy,0,0,0);
   C(o,0,0,0,.677,.381,red,16).rotation.x=pi/2;
   C(o,0,0,0,.259,.49,gold,16).rotation.x=pi/2;
   for(const s of pair)for(let k=0;k<5;k++)egg(o,.477*sin(tau*k/5),.477*cos(tau*k/5),s*.185,.107,.107,.107,ivory);
   const tire=prop(100,53.517,80,o,{r:1.37,cy:.03,color:navy,points:117,respawn:14});
   tick((dt,t,p)=>{
      let a=t*1.148+j*pi,X=99+18*sin(a),Z=78+j*9;
      tire.move(X,53.525,Z);tire.obj.rotation.z=-X/1.281;
      if(tire.alive&&bottom(p,52)&&close(p,X,Z,1.532))bump(cos(a)<0?-1:1,0,12,7)
   })
  }
  for(let j=0;j<4;j++){
   const o=q();parcel(o,0,0,0,paints[j]);prop(131+j*3.526,52.04,31+sin(j*2.151),o,{r:1,cy:.66,color:wood,angle:j*.331,touch:true})
  }
 }
}

// No. 28 • Nell stages her own matinee at floor level. Each prop belongs to the
// current visit. Only the journal wins stick, so all the toys can be reset.
function* floorVel38(h,F){
 const {D,B,R,U,J,G,W,A,P,Mint,M,Y,S,b,c,e,rod,ticket,reel}=h.pieces36;
 const {tick,task,win,get,toast,action}=h, {prop,bump,fx}=F;
 const coral=0xef6544,ice=0x86d6dc,rose=0xe56590,lemon=0xffd64c;
 const model=()=>new T.Group(),live=(q,x,y,z)=>{
   const o=batch(q);h.live.add(o);o.position.set(x,y,z);return o
 };
 const spot=(q,x,y,z,r,k)=>cyl(q,x,y,z,r,.045,k,16).rotation.x=pi/2;
 const bean=(q,x,y,z,w,H,d,k)=>e(x,y,z,w,H,d,k,q);
 const tile=(q,x,y,z,w,H,d,k,a=0)=>cube(q,x,y,z,w,H,d,k).rotation.z=a;
 function star(q,x,y,z,size,col){
    const f=new T.Shape();
    for(let j=0;j<10;j++){
      let r=j%2?.44*size:size;
      f[j?'lineTo':'moveTo'](r*sin(j*pi/5),r*cos(j*pi/5))
    }
    f.closePath();
    mesh(q,new T.ShapeGeometry(f),col,x,y,z)
 }
 function fox(q,x,y,z,s,col){
    const r=group(q,x,y,z);r.scale.setScalar(s);
    bean(r,0,0,0,.94,.78,.61,col);
    for(const v of S){
      cyl(r,.67*v,.62,-.07,.03,.99,col,9,.39).rotation.z=-v*.31;
      bean(r,.45*v,-.22,.39,.51,.34,.26,W).rotation.z=.31*v;
      bean(r,v*.38,.05,.58,.073,.11,.06,B)
    }
    bean(r,0,-.23,.69,.15,.11,.11,B)
 }
 // A hinged slate fires a curved train of painted scene flats. The last one
 // releases the fox in a tin. Beat the last click and ride the spring.
 const cards=[],x0=10,z0=82,foxX=9,foxZ=48;
 for(let j=0;j<20;j++){
   const u=j/19,x=x0+8*sin(pi*u),z=z0-31*u;
   const q=model(),k=[J,R,B,U][j%4];
   tile(q,0,1.26,0,1.63,2.45,.38,k);
   for(const v of S){
     tile(q,0,1.26+v*1.07,0,1.69,.12,.44,G);
     let f=group(q,0,1.29,v*.201);
     f.rotation.y=v===1?0:pi;
     if(j%3===0){spot(f,0,0,.025,.616,Y);spot(f,.175,.1,.068,.508,k)}
     else star(f,0,.023,.035,.65,j%2?W:G);
   }
   const o=live(q,x,.056,z);o.rotation.order='YXZ';o.rotation.y=atan2(8*pi*cos(pi*u),-31);
   cards.push(o)
 }
 // The clapper is painted on both faces so the return route reads too.
 b(10,.97,84.55,4.13,1.9,.69,B,false,.11);
 for(let j of [-1,1]){
   b(10,1.61,84.55+j*.35,4,.32,.063,W);
   for(let i=0;i<3;i++)b(8.8+i*1.2,1.61,84.55+j*.39,.66,.36,.05,B).rotation.z=-.36;
   for(let i=0;i<3;i++)b(9+i,.82,84.55+j*.36,.68,.68,.09,[coral,Y,Mint][i]).rotation.z=pi/4
 }
 const cl=model();tile(cl,1.86,0,0,4.15,.49,.71,W);
 for(let j=0;j<3;j++)tile(cl,.62+j*1.24,0,0,.68,.515,.75,B,-.36);
 const stick=live(cl,8.09,2.13,84.55);stick.rotation.z=.33;
 b(foxX,1.15,foxZ,4.25,2.21,3.6,J,false,.18);
 for(let y of [.24,2.12])b(foxX,y,foxZ,4.43,.31,3.79,G,false,.09);
 b(foxX,2.27,foxZ,3.96,.14,3.26,B);
 for(let j of [-1,1])for(let k of [-1,1])b(foxX+j*1.91,1.17,foxZ+k*1.64,.38,1.84,.37,R);
 star(h.g,foxX,1.18,foxZ+1.83,.83,Y);
 const head=model();fox(head,0,0,0,1.56,coral);
 cyl(head,0,1.07,0,1.04,.14,B,16);cyl(head,0,1.53,0,.79,.83,B,16,.71);
 cyl(head,0,1.28,0,.76,.19,R,16);
 for(let j of S)bean(head,.43*j,-1.12,.38,.56,.27,.24,R).rotation.z=j*.42;
 ball(head,0,-1.12,.6,.22,G);
 const spring=model();
 const helix=new T.CatmullRomCurve3(Array.from({length:97},(_,j)=>V(.65*cos(j*pi/8),j/16,.65*sin(j*pi/8))));
 mesh(spring,new T.TubeGeometry(helix,150,.089,6,false),Y,0,0,0);
 const jack=live(head,foxX,3,foxZ),coil=live(spring,foxX,2.18,foxZ);
 jack.visible=coil.visible=false;
 let start=-50,released=false,ridden=false;
 action(x0,1,84.55,'Snap the clapper',()=>{
   start=time;released=ridden=false;sfx('button');
   h.marlow42?.hear(h.world(x0,1,84.55),2.3,'slate');
   if(!get('fox38'))toast('Race the dominoes','Jump onto the tin before the fox gets out!')
 },4.1,()=>time-start>6);
 task('fox38','A flying entrance','Snap the striped clapper in the lantern hall. Race the dominoes to the star tin and jump on top before the fox springs out.',x0,1,84.55);
 // A low platform under the spring works the same with any hero.
 h.box(foxX,1.16,foxZ,4.25,2.32,3.6);
 tick((dt,t,p)=>{
   const a=t-start;
   if(a>7)return;
   stick.rotation.z=.33*min(1,abs(a-.1)*6);
   for(let j=0;j<cards.length;j++){
     const u=(a-.11-.143*j)*4;
     cards[j].rotation.x=1.431*max(0,min(1,u,(5.35-a)*3+j*.14));
     cards[j].position.y=.056+.188*sin(cards[j].rotation.x);
     if(u>=0&&u<dt*4&&j%3===0&&abs(p.x-11)<44&&abs(p.z-66)<48&&p.y<40)sfx('click8')
   }
   const u=a-3.05;
   if(!released&&u>=0){
      released=true;fx(foxX,3,foxZ,lemon,18)
   }
   if(released&&!ridden&&u<.31&&abs(p.x-foxX)<2.45&&abs(p.z-foxZ)<2.18&&p.y>=2.08&&p.y<6&&!ride){
      vel.y=31;grounded=false;ridden=true;sfx('pad');
      win('fox38','A flying entrance',465)
   }
   const f=max(0,min(1,u*6,(2.6-u)*2.3)),rise=f*(5.95+sin(u*18)*Math.exp(-2.3*max(0,u))*1.6);
   jack.visible=coil.visible=rise>.015;
   jack.position.y=2.24+rise;jack.scale.setScalar(min(1,f*1.65));jack.rotation.z=f*.18*sin(u*9);
   coil.scale.y=max(.01,rise*.145)
 });
 yield;
 // Three loose takes roll back and forth between rubber bumpers. A single
 // continuous run is needed to catch all three before the first winds back.
 const reels=[],strips=[[-112,-65,-76],[-110,-53,-68],[-104,-66,-60]];
 for(let j=0;j<3;j++){
   const [l,r,z]=strips[j],k=[coral,Mint,lemon][j],q=model();
   for(let x of [l-3,r+3]){
     b(x,.72,z,1.44,1.39,3.15,D,false,.23);
     for(let d of S)b(x,1.38,z+d*.85,1.37,.17,.45,k)
   }
   for(let i=0;i<5;i++)b(l+(r-l)*i/4,.184,z,1.18,.061,.48,k);
   reel(q,0,0,0,2.28,k);
   for(const v of S)spot(q,0,0,.991*v,.305,W);
   const o=prop((l+r)/2,2.405,z,q,{cy:0,r:2.23,points:80,respawn:16,color:k,onHit:()=>{
      const n=reels.filter(d=>!d.alive).length;
      if(n===3)win('takes38','Cut! Cut! Cut!',510);
      else if(!get('takes38'))toast('Cut!  '+n+' / 3','Tag the loose reels before they rewind.')
   }});
   o.h=4.56;reels.push(o)
 }
 task('takes38','Cut! Cut! Cut!','In the storm workshop, shoot all three rolling reels before any rewind. You have sixteen seconds from the first hit.',-84,1,-68);
 tick((dt,t,p)=>{
   if(p.y>52||p.z>39||p.x>44||p.z< -126)return;
   for(let i=0;i<3;i++){
      const o=reels[i];if(!o.alive)continue;
      let [l,r,z]=strips[i],phase=t*(.68+.11*i)+2.38*i,x=(l+r+(r-l)*sin(phase))*.5;
      o.move(x,2.405,z);o.obj.rotation.z=-x/2.28;
      if(abs(p.z-z)<1.17&&hypot(p.x-x,p.y-1.49)<2.96)bump(cos(phase),p.z-z,12,7)
   }
 });
 yield;
 // One pooled burst of kernels, sweets or timber offcuts per impact.
 // No allocations and no extra scene batches while everything is at rest.
 const bits=[];
 for(let j=0;j<24;j++){
    let q=model();
    if(j%3===0){
      bean(q,0,0,0,.31,.29,.31,Y);bean(q,.19,.1,0,.22,.21,.19,W);bean(q,-.11,.21,.08,.22,.21,.24,W)
    }else{
      cube(q,0,0,0,.44,.43,.5,j%2?coral:Mint);tile(q,0,0,0,.14,.47,.53,W)
    }
    let o=live(q,0,0,0);o.visible=false;bits.push({o})
 }
 let bit=0;
 function spill(x,y,z,H,n=10){
   for(let i=0;i<n;i++){
     const n=bit++%24,s=bits[n],a=bit*2.4,d=3.25+4.24*abs(cos(n*3.71));
     s.o.visible=true;s.o.position.set(x,y+H,z);
     s.y=y+.38;s.x=d*cos(a);s.z=d*sin(a);s.v=5+9*abs(cos(n*1.62));s.start=time
   }
 }
 tick((dt,t,p)=>{
   for(let j=0;j<bits.length;j++){
     const a=bits[j],o=a.o;
     if(!o.visible)continue;
     const u=t-a.start;
     if(u>2){o.visible=false;continue}
     const f=o.position;
     o.scale.setScalar(min(1,(2-u)*2.6));
     f.x+=a.x*dt;f.z+=a.z*dt;f.y+=a.v*dt;a.v-=29*dt;
     if(f.y<a.y){f.y=a.y;a.v=-.43*a.v;a.x*=.53;a.z*=.53}
     o.rotation.z+=a.x*dt*1.75;o.rotation.y+=a.z*dt*2
   }
 });
 function corn(x,y,z,angle){
   const q=model();
   // Scalloped striped cardboard, with two cinema badges.
   cyl(q,0,1.52,0,1.58,3,W,16,1.21);
   for(let i=0;i<8;i++){
      const f=group(q,0,0,0);f.rotation.y=i*pi/4;
      cube(f,0,1.5,1.415,.54,2.96,.085,R).rotation.x=.123;
      bean(f,0,3.04,1.48,.312,.26,.14,R)
   }
   for(const k of S){
      let f=group(q,0,1.56,1.46*k);if(k<0)f.rotation.y=pi;
      spot(f,0,0,.126,.9,J);star(f,0,0,.159,.78,Y)
   }
   for(let i=0;i<12;i++){
     let r=i<8?1.12:.52,a=i*2.4;
     bean(q,r*cos(a),3.11+(i>7?.4:0)+.13*sin(i),r*sin(a),.51,.49,.48,i%3?W:lemon)
   }
   prop(x,y,z,q,{r:1.74,cy:1.93,color:lemon,angle,touch:true,onHit:()=>spill(x,y,z,3.4,15)});
   for(let i=0;i<4;i++){
     const a=i*2.37+angle,d=2.4+.68*i;
     e(x+d*sin(a),y+.21,z+d*cos(a),.32,.24,.31,i%2?W:Y)
   }
 }
 function candy(x,y,z,k,a){
    const q=model();bean(q,0,.66,0,1.04,.65,.6,k);
    for(let j of S){
      cyl(q,j*1.29,.66,0,.57,.75,k,7,.14).rotation.z=-j*pi/2;
      cyl(q,j*.37,.66,0,.616,.22,W,14).rotation.z=pi/2
    }
    prop(x,y,z,q,{r:1.08,cy:.67,color:k,angle:a,touch:true,points:35,onHit:()=>spill(x,y,z,.8,4)})
 }
 corn(-80,.053,61,.3);corn(-114,.053,88,-.29);corn(-54,.053,31,.7);
 candy(-110,.052,48,rose,-.4);candy(-90,.052,81,coral,.46);candy(-48,.052,94,Mint,-.7);
 candy(-115,.052,93,Mint,.5);candy(-85,.052,60,rose,-.6);
 corn(106,.052,83,-2.79);candy(110,.052,89,R,-.3);
 corn(-48,52.053,99,.38);candy(-56,52.053,103,Mint,-.35);candy(-63,52.053,25,rose,.1);
 yield;
 // Nell built a miniature Palace from the kitchen's ginger wafers. Hitting
 // a supporting column peels the awning away, then tumbles the opposite one.
 const castle=[];
 function crumble(j){
   return o=>{
     const v=o.obj.position;spill(v.x,0,v.z,2.41,7);
     for(let n=0;n<castle.length;n++){
       const p=castle[n];
       if(n!==j&&p.alive&&!p.drop)p.drop=time+.13+.097*abs(j-n)
     }
   }
 }
 const cx=80,cz=-91;
 for(let j=0;j<4;j++){
    const q=model(),x=cx+((j%2)*2-1)*4.41,z=cz+(j<2?0:-6.5);
    for(let i=0;i<4;i++){
      cyl(q,0,.42+i*.8,0,1.98,.61,i%2?0xb95726:0xd78739,18);
      cyl(q,0,.81+i*.8,0,1.87,.205,W,18)
    }
    cyl(q,0,3.36,0,2.19,.47,Y,18);
    cyl(q,0,4.69,0,.31,2.35,j%2?coral:J,20,1.92);
    ball(q,0,5.91,0,.47,R);
    castle.push(prop(x,.065,z,q,{r:2.35,cy:2.53,color:A,onHit:crumble(j),respawn:29,touch:true}))
 }
 {
   const q=model();
   tile(q,0,.91,0,5.22,1.63,1.68,0xa35935);
   tile(q,0,1.77,0,5.43,.22,1.56,W);
   for(let j=-3;j<=3;j++){
     tile(q,j*.75,1.91,1.04,.74,.19,1.91,j%2?R:W);
     bean(q,j*.75,1.81,1.95,.37,.36,.12,j%2?R:W)
   }
   for(let i=-1;i<=1;i++)star(q,i*1.5,.91,.889,.54,Y);
   castle.push(prop(cx,3.14,cz,q,{r:2.25,cy:.96,color:W,onHit:crumble(4),respawn:29}))
 }
 tick((dt,t)=>{
   for(let j=0;j<castle.length;j++){
     const o=castle[j];
     if(o.drop){
       if(t>o.drop){o.drop=0;o.hit()}
       else o.obj.rotation.z=(j%2?1:-1)*.68*max(0,1-(o.drop-t)*4)
     }else if(o.alive)o.obj.rotation.z=0
   }
 });
 candy(75,.053,-85,R,-.36);candy(87,.053,-86,rose,.75);
 yield;
 // June's miniature scent collection fell from an overnight bag. Shattering
 // a bulb releases a coloured spray from the little atomizer at its neck.
 for(let j=0;j<4;j++){
   let q=model(),x=83+j*3.1,z=-67.4+2.82*sin(j*1.62),col=[Mint,P,rose,ice][j];
   cyl(q,0,.18,0,1.08,.27,G,16);
   bean(q,0,1.23,0,1.27,1.17,.83,col);
   cyl(q,0,2.37,0,.57,.56,G,16);
   cyl(q,.36,2.7,0,.15,1.12,A,10).rotation.z=pi/2;
   bean(q,-.65,2.71,0,.56,.43,.43,U);
   spot(q,0,1.19,.81,.45,W);star(q,0,1.2,.85,.35,U);
   prop(x,52.04,z,q,{cy:1.44,r:1.38,points:45,color:col,angle:.65*sin(j*3.2),touch:true,onHit:()=>{
     fx(x,54.6,z,col,19);fx(x,55.88,z,W,7)
   }})
 }
 // A folded clothes brush and the clasp on the upturned travelling bag.
 b(89,52.31,-73.8,14.42,.56,5.43,U,false,.27);
 b(89,52.65,-73.8,13.11,.16,4.42,P);
 b(89,52.43,-70.93,2.37,.58,.51,G);
 for(let j=0;j<11;j++)b(86+j*.62,53.21,-73.8,.41,1.01,2.07,W);
 b(89,53.97,-73.8,7.81,.51,2.69,M,false,.24);
 b(94.1,53.94,-73.8,3.25,.46,.9,M,false,.19);
 yield;
 // Nell's hand-painted skittles live just past the last stop of her bus.
 // Wind the fox, sight down the moving brass guide and knock down all six.
 const bx=131,bz=31,rail=group(h.live,bx,52.12,bz);
 for(let v of S){
   for(let i=0;i<15;i++)b(bx+v*9,52.063,bz+2.06*i,.17,.067,1.51,i%2?R:W);
   b(bx+v*4.52,52.067,bz+33,8.61,.063,.36,R)
 }
 const launcher=model();
 for(let v of S){
   tile(launcher,1.97*v,.24,0,.49,.42,6.26,J);
   for(let j=0;j<3;j++)tile(launcher,1.96*v,.48,2.45-j*2.17,.54,.12,.54,G)
 }
 tile(launcher,0,.63,-2.74,4.44,1.08,.86,R);
 ring(launcher,0,1.56,-2.83,.59,.14,G);
 for(let j=0;j<8;j++)cyl(launcher,0,-.041,5+j*2.07,.23,.048,lemon,12);
 const slot=batch(launcher);rail.add(slot);
 const racer=model();
 tile(racer,0,.49,0,2.44,.61,3.04,J);
 for(let j of S)for(let k of S){
   cyl(racer,1.29*j,.49,.9*k,.52,.29,B,16).rotation.z=pi/2;
   cyl(racer,1.45*j,.49,.9*k,.282,.11,G,12).rotation.z=pi/2
 }
 fox(racer,0,1.59,0,1.22,coral);
 const engine=live(racer,bx,52.12,bz);
 const pins=[];
 for(let j=0;j<3;j++)for(let i=0;i<=j;i++){
   const q=model(),x=bx+3.27*(i-j*.5),z=bz+22+j*3.5,k=[R,J,Mint][j];
   cyl(q,0,.21,0,1,.42,G,16);bean(q,0,1.11,0,1.04,1.12,1.04,k);
   cyl(q,0,2.06,0,.48,.93,W,18,.7);cyl(q,0,2.28,0,.57,.18,R,18);
   ball(q,0,2.9,0,.82,W);
   for(let v of S){
     bean(q,v*.45,3.83,0,.31,.71,.32,W).rotation.z=-v*.28;
     bean(q,v*.45,3.85,-.21,.19,.49,.15,P).rotation.z=-v*.28;
     ball(q,v*.29,3,-.753,.083,B)
   }
   ball(q,0,2.75,-.821,.11,P);
   star(q,0,1.17,1.057,.61,Y);
   pins.push({o:live(q,x,52.051,z),x,z,down:-1,way:1})
 }
 let fired=-99,aim=0,count=0;
 function fall(p,t,way){
    p.down=t;p.way=way;count++;sfx('click8');point(30);
    if(count===6)win('bunny38','Six in one',485)
 }
 action(bx,53.45,bz-3.16,'Launch the fox',()=>{
   fired=time;count=0;sfx('shop.winder')
 },4.82,()=>time-fired>3.52);
 task('bunny38','Six in one','Behind the cardboard town in Nell’s room, launch the wooden fox when the brass dots line up with the lead rabbit. Topple all six in one run.',bx,53,bz-3.16);
 tick((dt,t,p)=>{
    if(p.y<26||p.x<10||p.z< -36)return;
    const a=t-fired;
    if(a>3.52)aim=.237*sin(1.76*t);
    rail.rotation.y=aim;
    const d=a>3.52?0:a<1.52?min(32,a*27):32*(1-min(1,(a-1.52)*.51));
    const x=bx+d*sin(aim),z=bz+d*cos(aim);
    engine.rotation.y=aim;engine.position.set(x,52.058,z);
    for(const r of pins){
       if(a<1.48&&r.down<0){
          if(hypot(x-r.x,z-r.z)<2.24)fall(r,t,r.x<x?-1:1);
          else for(const k of pins){
             if(k.down>=0&&t-k.down>.095&&r.z>k.z&&abs(k.x-r.x)<1.8){
               fall(r,t,r.x<k.x?-1:1);break
             }
          }
       }
       if(r.down>=0){
          const u=min(1,(t-r.down)*5.4,max(0,(3.48-a)*2.4));
          r.o.rotation.x=u*1.47;r.o.rotation.z=-u*r.way*.34;
          r.o.position.set(r.x+u*r.way*.58,52.051+u*.94,r.z+u*1.34);
          if(a>3.48)r.down=-1
       }
    }
    if(a>0&&a<1.25&&abs(p.y-53)<1.62&&hypot(p.x-x,p.z-z)<2)bump(p.x-x,1.1,9,6)
 });
 yield;
 // The studio floor doubles as a dry run for a shadow parade. Three hand
 // cranked birds cross the rug on cam wheels. Their offset determines the gaps.
 for(let j=0;j<3;j++){
    const q=model(),shade=[J,U,B][j],wing=[Mint,R,G][j];
    tile(q,0,.71,0,3.92,.52,1.81,shade);
    for(let s of S){
       cyl(q,s*1.18,.53,.76,.56,.56,Y,14).rotation.x=pi/2;
       cyl(q,s*1.18,.54,1.046,.24,.08,shade,12).rotation.x=pi/2;
       cyl(q,s*1.18,.53,-.76,.56,.56,Y,14).rotation.x=pi/2
    }
    cyl(q,0,1.54,0,.18,1.76,G,10);
    bean(q,0,2.87,0,1.39,1.53,.35,shade);
    bean(q,0,3.97,0,1.64,1.15,.41,wing);
    for(let s of S){
       tile(q,s*1.02,4.64,0,1.07,1.07,.33,wing,.76);
       bean(q,s*1.62,2.77,0,.61,1.18,.27,wing).rotation.z=s*.47;
       for(let v of S){
          spot(q,s*.69,4,.44*v,.59,Y);
          spot(q,s*.71,4,.49*v,.32,B);
          spot(q,s*.59,4.12,.53*v,.09,W)
       }
    }
    tile(q,0,3.41,0,.46,.46,1.07,G,.79);
    for(let v of S)for(let s of S)for(let i=0;i<3;i++)spot(q,s*.42,2.94-.42*i,v*.396,.149,wing);
    const z=108+j*5.7,x0=-110+j*3,dist=22,kx=j*1.38,speed=.59+j*.107;
    const o=prop(x0+dist*sin(kx),104.044,z,q,{r:2.11,cy:2.37,points:85,respawn:19,color:wing,
       onHit:o=>spill(o.obj.position.x,104,z,3.72,10)});
    for(const v of S){
       const x=x0+v*(dist+2.77);
       b(x,104.14,z,1.07,.24,3.47,wing);
       ticket(x,104.285,z,.03*j)
    }
    tick((dt,t,p)=>{
       if(!o.alive||p.y<61||p.x>52||p.z< -38)return;
       let a=kx+t*speed,x=x0+dist*sin(a);
       o.move(x,104.052+.138*abs(sin(2*x)),z);o.obj.rotation.z=.083*sin(2*x);
       if(abs(p.z-z)<1.41&&abs(p.x-x)<2.42&&abs(p.y-105.4)<2.55)bump(cos(a),p.z-z,12,7)
    })
 }
 // Paint pots and brushes beside the copy stand. A few curls of red and teal
 // paper lead away from the work bench to the rehearsal area.
 for(let j=0;j<5;j++){
    const q=model(),x=-75+4.6*cos(j*1.33),z=40+5.6*sin(j*1.33),k=[R,Mint,ice,Y,coral][j];
    cyl(q,0,1.37,0,1.49,2.64,k,20,1.31);
    cyl(q,0,1.31,0,1.46,.94,W,20,1.405);
    cyl(q,0,2.72,0,1.61,.21,D,18);
    cyl(q,0,2.84,0,1.42,.08,k,18);
    spot(q,0,1.37,1.48,.41,k);
    let stick=group(q,0,2.81,0);stick.rotation.z=.53*cos(2.83*j);
    cyl(stick,0,1.61,0,.14,3.85,M,12);
    cyl(stick,0,3.62,0,.27,.91,G,12);bean(stick,0,4.52,0,.34,.78,.34,k);
    prop(x,104.064,z,q,{r:1.52,cy:1.5,touch:true,color:k,angle:.47*sin(j*1.71),onHit:()=>fx(x,107,z,k,14)})
 }
 for(let j=0;j<12;j++){
    let x=-83.21+4.34*sin(.65*j),z=48.36+4.23*j;
    b(x,104.126,z,1.63,.07,2.41,j%2?R:Mint).rotation.y=-.78*cos(j*.95)
 }
 yield
}

// Only two named households keep animals. A pet can make a sound at its
// own position. An adult must still find and identify the toy independently.
const approach47=()=>['Auto','On','Quiet'].includes(stats.petMode47)?stats.petMode47:'Auto';
function instincts47(){
 return !(race13)&& (approach47()==='On'||approach47()==='Auto'&&humansMode18()==='on')
}
function hideCue47(){
 const panel=$('petCue47');if(panel&&!panel.hidden)panel.hidden=true
}
function petKit47(h,dog){
 const name=dog?'Pip':'Inky';
 let panel=$('petCue47');
 if(!panel){
   panel=document.createElement('div');panel.id='petCue47';panel.hidden=true;
   panel.innerHTML=paw47()+'<span></span><div><i></i></div>';$('hud').appendChild(panel)
 }
 const caption=panel.querySelector('span'),bar=panel.querySelector('i');
 let expired=-1,amount=-1,colour='',last=0;
 function tell(label,fraction=0,hot=false){
   if(home26!==h||!label||h.cases40?.blocked||hide18.grab||player.z<5874||abs(player.y-h.pet47.level)>38||race13)return;
   expired=time+.16;
   const text=name+' · '+label,ink=hot?'#ff786a':dog?'#ffcd50':'#c5a4ff';
   if(panel.hidden||caption.textContent!==text){caption.textContent=text;amount=-1;colour=''}
   if(colour!==ink){panel.style.setProperty('--petHue',ink);colour=ink}
   const v=Math.round(clamp(fraction,0,1)*45);
   if(amount!==v){bar.style.transform='scaleX('+(v/45)+')';amount=v}
   panel.hidden=false
 }
 h.tick((dt,t,p)=>{
   if(!panel.hidden&&(t>expired||abs(p.y-h.pet47.level)>38||p.z< -126||h.cases40?.blocked||hide18.grab))hideCue47()
 });
 const noisePos=V();
 return {
   live:instincts47,tell,
   visible(p){
     return instincts47()&&p.z> -123&&abs(p.y-h.pet47.level)<38&&!ride&&!active&&!h.cases40?.blocked&&!hide18.grab&&!h.bell39?.boxed44&&
      time>max(smokeUntil,shadowUntil,hide18.safe,h.interval42||0)
   },
   alert(x,y,z,strength){
     if(!instincts47()||time<last||h.cases40?.blocked||hide18.grab||h!==home26)return;
     last=time+1.35;
     h.bell39?.hear(noisePos.set(6000+x,y,6000+z),strength,'pet47')
   },
   sound(f,hz,d,amount,delay=0){
     if(!soundOn||!audioCtx||audioCtx.state!=='running'||player.z<5874||abs(player.y-h.pet47.level)>=42||amount<.001)return;
     const a=audioCtx,t=a.currentTime+delay,o=a.createOscillator(),g=a.createGain();
     o.type='triangle';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(hz,t+d);
     g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(amount,t+.012);
     g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.005)
   },
   win(){
     const id=dog?'pawPip47':'pawInky47';
     if(stats[id]||!instincts47())return;
     stats[id]=1;dirty=true;point(325,false);spark(player,16,0xffca08,5);sfx('win');save();
     h.toast(name+'’s paw print',stats.pawPip47&&stats.pawInky47?'Both prints collected. See them in Pause → Clock → Pets.':'A new print in Pause → Clock → Pets.')
   }
 }
}
// Pip, Mrs Bell's dachshund. The chequered collar and No. 7 medallion
// are cut from the colours of her little race cars. +Z is forward.
function dog47(h,bx,bz,face){
 const root=group(h.live),G=()=>new T.Group(),coat=0xaf4a21,chestnut=0x873215,
  ear=0x652316, edge=0x361421, tan=0xf39a4d, ivory=0xffe2b0,white=0xfff3da,
  dark=0x141322,deep=0x291522,gold=0xffb829,bronze=0xbc5822,teal=0x0c989c,sea=0x15495a;
 const finish=(p,q)=>{const o=batch(q);p.add(o);return o};
 function ov(q,x,y,z,w,H,d,c,n=12){
  if(n<=12&&max(w,H,d)<.28)n=min(n,8);
  const o=mesh(q,unit27(n,Math.ceil(n*.555)),c,x,y,z);o.scale.set(w,H,d);return o
 }
 function badge(q,x,y,z,r,thick,c){
   const o=mesh(q,new T.CylinderGeometry(r,r,thick,24),c,x,y,z);
   o.rotation.x=pi/2
 }
 // A quilted pit-stop mat with an embroidered edge and two racing stripes.
 const rug=group(h.g,bx,0,bz);rug.rotation.y=face;
 for(const [r,y,c] of [[1,.028,sea],[.965,.054,teal],[.895,.082,sea],[.879,.107,teal]]){
   const o=cyl(rug,0,y,0,1,.04,c,44);o.scale.x*=3.75*r;o.scale.z*=5.45*r
 }
 for(let i=0;i<35;i++){
    const a=tau*i/35;
    cube(rug,3.49*sin(a),.0785,5.07*cos(a),.266,.018,.042,ivory).rotation.y=atan2(5.07*sin(a),3.49*cos(a))
 }
 for(let s of [-1,1])for(let i=0;i<2;i++)
   cube(rug,s*(2.41+.26*i),.133,0,.159,.009,6.08-i*1.03,i?gold:ivory);

 const torso=G();
 ov(torso,0,.03,-.67,1.263,1.22,3.138,coat,20);
 ov(torso,0,.119,-2.33,1.224,1.262,1.395,coat,16);
 ov(torso,0,.073,1.15,1.274,1.446,1.43,coat,20);
 ov(torso,0,-.135,1.845,.984,1.247,.842,ivory,18);
 ov(torso,0,.728,1.758,1.211,1.59,1.159,chestnut,18).rotation.x=.45;
 // A double row of racing checks inset in a turned turquoise binding.
 const neck=group(torso,0,.81,1.897);neck.rotation.x=.512;
 cyl(neck,0,0,0,1.30,.68,teal,32);
 for(const s of [-1,1])cyl(neck,0,s*.306,0,1.326,.089,sea,32);
 for(let i=0;i<32;i++)for(let k=0;k<2;k++){
   const a=i*tau/32;
   cube(neck,1.301*sin(a),.109*(2*k-1),1.301*cos(a),.256,.216,.029,(i+k)%2?dark:ivory).rotation.y=a
 }
 const fob=group(torso,0,-.272,3.018);
 ring(fob,0,.471,0,.124,.049,gold);
 badge(fob,0,0,0,.446,.112,bronze);badge(fob,0,0,.06,.418,.042,gold);
 badge(fob,0,0,.089,.321,.022,teal);
 cube(fob,0,.149,.118,.265,.073,.031,white);
 cube(fob,.009,-.024,.118,.084,.395,.03,white).rotation.z=-.46;
 const body=finish(root,torso);
 const skull=G();
 ov(skull,0,.02,.06,1.623,1.536,1.458,coat,28);
 // Paint the brow directly onto the head vertices, leaving a warm rim
 // around the back of the skull and avoiding a second overlapping shell.
 const head=finish(root,skull),geom=head.children[0].geometry;
 const pos=geom.attributes.position,col=geom.attributes.color,shade=new T.Color(deep),base=new T.Color(coat),c=new T.Color();
 for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
    const a=clamp((z+.09)*1.35,0,1)*clamp((.957-abs(y+.084-.141*x*x))*2.19,0,1);
    c.copy(base).lerp(shade,1-Math.pow(1-a,3));col.setXYZ(i,c.r,c.g,c.b)
 }
 const mask=G(),eyes=G(),j=G(),ears=[];
 ov(mask,0,-.38,1.404,.76,.554,1.003,tan,20).rotation.x=.15;
 for(const s of [-1,1]){
   ov(mask,s*.366,-.651,1.78,.614,.486,.694,ivory,18);
   ov(mask,s*.709,-.566,1.928,.056,.055,.056,chestnut,8);
   for(let i=0;i<3;i++)ov(mask,s*(.448+i*.137),-.71+.087*(i%2),2.462-.065*i,.035,.036,.041,chestnut,8);
   ov(mask,s*.77,.547,1.238,.286,.125,.118,tan,12).rotation.z=-.34*s;
   ov(mask,s*.78,.023,1.339,.262,.046,.062,0x120d1c,10).rotation.y=s*.46;
   const eye=group(eyes,s*.78,0,1.27);eye.rotation.y=s*.46;
   ov(eye,0,0,0,.386,.404,.148,dark,16);
   ov(eye,0,0,.074,.275,.32,.128,0xffad35,16);
   ov(eye,-.026*s,.039,.161,.198,.266,.097,0x120e20);
   ov(eye,.067,.184,.241,.082,.075,.037,white,10);
   ov(eye,-.116,-.048,.237,.038,.038,.024,ivory,8);
   // Rounded pendulous pinnae. The dark rim turns back on the inside.
   const flap=G();
   ov(flap,0,-.783,0,.479,1.234,.787,ear,17);
   ov(flap,s*.16,-1.64,-.136,.418,1.058,.813,ear,18);
   ov(flap,s*.16,-2.056,-.31,.379,.731,.632,ear,15);
   ov(flap,s*.071,-1.65,.286,.329,.907,.483,ear,13);
   ov(flap,s*.452,-.611,.162,.067,.524,.162,chestnut,11).rotation.x=.094;
   ov(flap,s*.48,-.972,-.186,.067,.53,.091,chestnut,10);
   const o=finish(head,flap);o.position.set(s*1.39,.921,-.054);ears.push({o,s})
 }
 ov(mask,0,-.305,2.331,.481,.325,.328,dark,21);
 ov(mask,0,-.468,2.388,.269,.264,.21,dark,15);
 ov(mask,-.087,-.126,2.551,.168,.06,.055,0x8a8292).rotation.z=.152;
 for(let s of [-1,1])ov(mask,s*.265,-.339,2.591,.084,.065,.042,0x05060c,10);
 finish(head,mask);
 const gaze=finish(head,eyes);gaze.position.y=.046;
 // A hinged lower jaw and tongue that peek out when panting.
 ov(j,0,-.208,.44,.704,.31,.837,ivory,16);
 ov(j,0,-.05,.491,.665,.223,.876,edge,15);
 ov(j,0,.039,1.102,.427,.158,.482,0xf56a73,15);
 ov(j,0,.073,1.406,.02,.08,.144,0xc14760,9);
 const jaw=finish(head,j);jaw.position.set(0,-.821,.809);
 const legs=[];
 for(let s of [-1,1])for(let lead of [-1,1]){
   const leg=G();
   ov(leg,0,1.843,0,lead>0?.441:.586,1.044,lead>0?.55:.804,coat,14);
   ov(leg,0,1.112,-.021,.378,.853,.384,tan);
   ov(leg,0,.573,.019,.389,.493,.396,ivory);
   ov(leg,0,.349,.134,.471,.336,.536,ivory);
   ov(leg,0,.072,.156,.268,.072,.249,edge,9);
   for(let k of [-1,0,1]){
      ov(leg,k*.244,.267,.53-.103*abs(k),.215,.23,.271,ivory,10);
      ov(leg,k*.244,.069,.53-.103*abs(k),.112,.069,.14,edge,8)
   }
   legs.push({o:finish(root,leg),s,lead})
 }
 // The short, tapered brush pivots about the rump.
 const brush=G(),curve=new T.CatmullRomCurve3([V(),V(0,.303,-.748),V(0,1.102,-1.206),V(0,2.01,-1.375),V(0,2.59,-1.673)]);
 const tube=new T.TubeGeometry(curve,18,.31,8,false),p=tube.attributes.position;
 for(let i=0;i<p.count;i++){
   const u=Math.floor(i/9)/18,pt=curve.getPointAt(u);
   p.setXYZ(i,mix(p.getX(i),pt.x,.67*u),mix(p.getY(i),pt.y,.67*u),mix(p.getZ(i),pt.z,.67*u))
 }
 tube.computeVertexNormals();mesh(brush,tube,ear);
 ov(brush,0,2.38,-1.565,.182,.513,.165,ivory).rotation.x=-.512;
 const tail=finish(root,brush);tail.position.set(0,.48,-3.122);tail.scale.set(.90,.921,.89);
 let scent=0,shout=0,fond=0,last=0;
 function pose(t,sleep,crouch,stride,speed,hop,state,age){
   const dt=clamp(t-last,0,.125),k=1-Math.exp(-dt*14);last=t;
   scent=mix(scent,state==='sniff'||state==='decoy'||state==='roam'&&speed<.22?1:0,k);
   shout=mix(shout,state==='bark'?1:0,k);
   fond=mix(fond,state==='owner'||state==='play'?1:0,k);
   const awake=1-sleep,sniff=awake*awake*scent,co=awake*crouch,run=awake*speed,air=clamp(hop*.63,0,1);
   // The two short calls start on take-off, .285 seconds apart.
   const breath=.046*sin(3.2*t),bob=.114*run*abs(sin(stride)),beat=sin(17*t);
   const bark=state==='jump'?Math.pow(max(0,cos((age-.074)*tau/.285)),2):shout*(.43+.34*sin(age*15-.674));
   const dip=max(co,sniff),noseWave=sniff*(.061*sin(t*20));
   body.position.y=2.338+breath+bob-1.18*sleep-.483*dip+.183*bark;
   body.scale.y=1-.22*sleep+.014*sin(t*3.2);
   body.rotation.x=.185*dip-.133*shout-.083*air+.029*run*sin(stride*2);
   head.position.set(-.143*sleep,4.39+breath+bob-2.798*sleep-1.304*co*(1-sniff)-2.054*sniff+.183*shout+.263*bark,2.573+.112*dip);
   head.rotation.set(.17+.067*sin(2.51*t)*awake-.132*sleep+.421*sniff+noseWave-.354*shout-.224*bark+.067*co-.25*fond-.131*air,
      -.29*sleep+.092*sin(2*t)*awake+.212*sniff*sin(t*6),-.139*sleep+.071*sin(1.77*t)+.257*fond*sin(2.1*t));
   gaze.scale.y=max(.014,awake*(1-Math.pow(max(0,cos(2.65*t)),70))*(1-.176*co));
   gaze.visible=awake>.09;
   jaw.rotation.x=.018+(.379+.069*beat)*max(run,fond)*(1-sniff)*(1-bark)+bark*.735;
   for(const {o,s} of ears){
     o.rotation.set(.083+.163*run+.159*run*sin(2*stride-.97)+.242*air+.34*sleep-.292*sniff,
       -.11*s,s*(.161+.123*run*(1+sin(stride*2-.49))+.555*air+.306*bark+.661*sleep+.218*sniff));
   }
   for(const {o,s,lead} of legs){
     const a=stride+(s*lead>0?pi:0),lift=max(0,sin(a))*run;
     o.rotation.x=.133*run*cos(a)-lead*.153*air;
     o.position.set(s*(lead>0?.792+.242*sleep:.886),.533*lift+.239*air+max(0,sin(o.rotation.x))*.54,lead>0?1.659:-2.376);
     o.position.z-=.848*run*cos(a)-lead*(.348*dip+.631*air)-sleep*(lead>0?1.519:.752);
     o.scale.y=1-(lead>0?.488:.436)*sleep-.236*lift-.138*dip
   }
   tail.position.y=body.position.y+.487+.51*dip;
   tail.rotation.set(.211*sleep+.151*co+.069*run*sin(stride),mix(.157*sin(5*t),.526,sleep),mix(.34*sin(4*t)+.253*sin(t*9),2.214,sleep)+(.414*fond+.33*run+.222*co)*beat)
 }
 pose(0,1,0,0,0,0,'nap',0);
 return {root,pose}
}
// Pip plays with a hand-repaired race ball. Inky prefers an empty reel.
// The player sets the rolling object in motion before the animal commits.
function roller47(h,dog){
 const ax=dog?-26:66,az=dog?22:20,bx=dog?19:54,bz=dog?34:-6;
 const ink=0x152641,cream=0xffecc1,gold=0xffba38,red=0xce3949,petrol=0x088781;
 const body=new T.Group(),frame=group(h.live),L=hypot(bx-ax,bz-az);
 const y=dog?.96:1.09;
 const shade=group(h.live);yShade11(shade,0,.058,0,y*3.56,y*2.16,.76);
 if(dog){
   const cover=tex(384,192,(c,w,H)=>{
     c.fillStyle='#f14c39';c.fillRect(0,0,w,H);
     for(let sx of [0,192]){c.fillStyle='#ffba45';c.fillRect(sx,0,94,192)}
     c.fillStyle='#fff1cd';c.fillRect(0,60,w,72);
     for(let i=0;i<24;i++){
       c.fillStyle='#192b45';c.fillRect(i*16,80+(i%2)*16,16,16)
     }
     for(let k of [61,130]){c.fillStyle='#994339';for(let i=0;i<w;i+=9)c.fillRect(i,k,5,2)}
   });
   const m=mesh(body,new T.SphereGeometry(y,28,20),new T.MeshLambertMaterial({map:cover}));
   m.rotation.z=.54;
   for(let k of [-1,1]){
     const dot=cyl(body,k*.91,0,0,.34,.094,ink,24);dot.rotation.z=pi/2;
     cyl(body,k*.975,0,0,.25,.041,cream,24).rotation.z=pi/2
   }
 }else{
   cyl(body,0,0,0,.657,.72,ink,26).rotation.z=pi/2;
   for(const s of [-1,1]){
     const side=s*.41;
     cyl(body,side,0,0,y,.128,0x8b3853,32).rotation.z=pi/2;
     cyl(body,s*.483,0,0,1.016,.048,gold,32).rotation.z=pi/2;
     cyl(body,s*.517,0,0,.925,.035,0x974255,32).rotation.z=pi/2;
     for(let i=0;i<6;i++){
       const a=tau*i/6;
       cyl(body,s*.55,.61*sin(a),.61*cos(a),.217,.07,ink,14).rotation.z=pi/2
     }
     cyl(body,s*.61,0,0,.256,.21,gold,18).rotation.z=pi/2;
     cyl(body,s*.731,0,0,.128,.038,ink,12).rotation.z=pi/2
   }
 }
 const spin=dog?body:batch(body);frame.add(spin);
 frame.rotation.y=atan2(bx-ax,bz-az);frame.position.set(ax,y,az);
 const jewel=mesh(frame,unit27(9,6),flat(0xffe771),0,2.02,0);
 let clock=30;
 const roll={x:ax,z:az,go(){clock=0},get available(){return clock>=14},get moving(){return clock<2.25},get out(){return clock<10}};
 h.tick((dt,t,p)=>{
   clock+=dt;
   const f=clamp(clock/2.2,0,1),u=clock<11?f*(2-f):0;
   roll.x=mix(ax,bx,u);roll.z=mix(az,bz,u);
   const visible=p.y<39&&p.z> -126&&hypot(p.x-roll.x,p.z-roll.z)<107;
   const k=clock<10?1:clock<11?1-(clock-10):clamp((clock-11)*2,0,1);
   frame.visible=shade.visible=visible&&k>.01;
   if(!frame.visible)return;
   shade.position.set(roll.x,0,roll.z);frame.scale.setScalar(k);
   frame.position.set(roll.x,k*y+(dog?1.13:0)*abs(sin(4.5*pi*f))*(1-f),roll.z);
   spin.rotation.x=u*L/y;
   frame.rotation.z=dog?0:.106*sin(u*L*1.41)*(1-f);
   jewel.visible=roll.available&&instincts47();jewel.position.y=1.98+.14*sin(4*t);jewel.scale.set(.073,.176,.073)
 });
 return roll
}
function* pet38(h,F){
 const dog=h.num===25, bx=dog?-35:87,bz=dog?27:6,face=dog?1.12:-1.13;
 const ink=0x191930,fur=0x282843,tip=0x3a3855,white=0xffefcf,wine=0x962143,
   ruby=0xd43750,gold=0xffb635,ear=0xb76572,nose=0xd87978,voidC=0x090c1b;
 let cat;
 let x=bx,z=bz,level=0,yaw=face,sleep=1,crouch=0,stride=0,speed=0,hop=0,age=0,state='nap',lockedX,lockedZ,until=0,tries=0,dx=0,dz=0;
 const shadow=new T.Group();h.live.add(shadow);
 yShade11(shadow,0,.181,0,6.74,9.96,.72);
 function inky(){
 const G=()=>new T.Group(),mount=(parent,part)=>{let o=batch(part);parent.add(o);return o};
 function ov(q,x,y,z,w,h,d,c,n=16){
   const a=mesh(q,unit27(n,Math.ceil(n*.65)),c,x,y,z);a.scale.set(w,h,d);return a
 }
 // A quilted velvet floor mat, cord trim and a theatre bell with a striker.
 const bed=new T.Group();h.g.add(bed);bed.position.set(bx,0,bz);bed.rotation.y=face;
 h.shade(bx,-.034,bz,13,14);
 for(const [r,y,c] of [[1,.035,wine],[.956,.07,gold],[.929,.103,wine],[.77,.125,0xb12e47]]){
   const a=cyl(bed,0,y,0,1,.043,c,48);a.scale.x*=5.8*r;a.scale.z*=6.84*r
 }
 for(let k=0;k<28;k++){
   const a=tau*k/28;
   ov(bed,4.99*sin(a),.147,5.84*cos(a),.12,.052,.12,gold,9)
 }
 const xi=bx-6.7,zi=bz+2.95,brass=0xcd7427,desk=G();h.g.add(desk);desk.position.set(xi,.02,zi);
 for(let [r,y,d,c] of [[1.07,.11,.22,ink],[.99,.24,.09,gold],[.88,.35,.16,brass],[.135,1.24,.38,ink],[.34,1.44,.14,gold]])cyl(desk,0,y,0,r,d,c,24);
 ov(desk,0,.448,0,.85,.71,.85,gold,24);
 ov(desk,0,.34,0,.39,.061,.912,ink);
 ov(desk,-.54,.74,.56,.093,.18,.072,white,10);
 cat=G();h.live.add(cat);
 // Head and ears are rigidly bound. Eye slits are separate so they can blink.
 const m=G();
 ov(m,0,.06,-.11,2.05,1.79,1.76,fur,26);
 ov(m,0,.018,.32,2.01,1.56,1.61,ink,24);
 ov(m,0,.04,.88,1.83,1.27,1.214,voidC,24);
 const eyes=G();
 for(const s of [-1,1]){
   // A curled rim from the temple to the tip, with the ear canal recessed.
   const earPiece=G();m.add(earPiece);earPiece.position.set(s*1.32,1.57,.17);earPiece.rotation.z=-s*.345;earPiece.rotation.x=-.12;
   const cone=(w,ht,d,y,z,c)=>{let o=mesh(earPiece,new T.CylinderGeometry(.07,1,ht,12),c,0,y,z);o.scale.set(w,1,d)};
   cone(.96,2.19,.66,0,0,fur);cone(.638,1.52,.39,-.07,.342,ear);
   ov(m,s*1.14,-.74,.54,.94,.74,.99,ink);
   ov(m,s*.46,-.72,1.64,.665,.525,.532,white);
   ov(m,s*.66,-.73,2.125,.052,.06,.05,0x8d6a6a,8);
   ov(m,s*.52,-.85,2.143,.046,.048,.04,0x8d6a6a,8);
   for(let i=0;i<3;i++)rod12(m,[s*.91,-.64-i*.095,1.91],[s*(2.72-.1*i),-.48-i*.35,1.61],.028,0xddbc9e);
   ov(eyes,s*.793,0,1.953,.354,.371,.098,voidC).rotation.y=s*.36;
   ov(eyes,s*.798,0,1.997,.27,.37,.119,flat(0xffbf5b)).rotation.y=.37*s;
   ov(eyes,s*.798,-.004,2.099,.061,.336,.08,voidC);
   ov(eyes,s*.798-.08,.154,2.169,.063,.061,.05,flat(white),9)
 }
 ov(m,0,-.991,1.388,.718,.46,.504,white);
 ov(m,0,-.532,2.117,.265,.156,.131,nose);
 ov(m,0,-.62,2.12,.164,.14,.124,nose);
 const head=mount(cat,m),look=mount(head,eyes);
 const chest=G();
 ov(chest,0,.07,-.75,1.76,1.77,3.32,fur,22);
 ov(chest,0,-.125,-2.28,1.81,1.767,1.895,fur);
 ov(chest,0,.12,1.54,1.559,1.84,1.635,ink);
 ov(chest,0,.63,1.978,1.498,1.91,1.289,ink);
 ov(chest,0,.02,2.576,1.13,1.575,.82,white);
 ov(chest,0,.954,2.325,1.557,.64,1.38,wine);
 for(const s of [-1,1])ov(chest,s*.625,.478,3.52,.652,.53,.301,ruby).rotation.z=s*.19;
 ov(chest,0,.45,3.757,.351,.345,.29,wine);
 ov(chest,0,-.105,3.593,.36,.376,.351,gold);
 ov(chest,0,-.198,3.936,.098,.066,.066,ink);
 const body=mount(cat,chest),legs=[];
 for(const s of [-1,1])for(const j of [-1,1]){
   const q=G();
   ov(q,0,2.50,-.05,j>0?.55:.82,1.762,j>0?.59:1.161,fur);
   ov(q,0,1.383,.026,.508,1.198,.477,ink);
   ov(q,0,.804,.096,.524,.625,.494,white);
   ov(q,0,.417,.329,.621,.402,.748,white);
   for(let i of [-1,1])ov(q,i*.182,.352,1.047,.023,.106,.025,0xc6a588,8);
   legs.push({o:mount(cat,q),s,j})
 }
 // A single animated tube follows a soft hook. No geometry allocation each frame.
 const N=21,K=9,geo=new T.BufferGeometry(),pos=new T.BufferAttribute(new Float32Array((N+1)*K*3),3),
    norm=new T.BufferAttribute(new Float32Array(pos.array.length),3),cols=[],inds=[];
 for(let i=0;i<=N;i++)for(let j=0;j<K;j++){
   const a=i*K+j,b=i*K+(j+1)%K;
   if(i<N)inds.push(a,b,a+K,b,b+K,a+K);
   const c=new T.Color(i>N-5?white:i===N-5?tip:ink);cols.push(c.r,c.g,c.b)
 }
 geo.setIndex(inds);geo.setAttribute('position',pos);geo.setAttribute('normal',norm);geo.setAttribute('color',new T.Float32BufferAttribute(cols,3));
 geo.boundingSphere=new T.Sphere(V(0,3,-2),11);
 const tail=mesh(cat,geo,new T.MeshLambertMaterial({vertexColors:true}));
 const curve=Array.from({length:N+1},()=>V()),dir=V(),side=V(),next=V(),rad=V();
 function curl(t,sleep,crouch){
   for(let i=0;i<=N;i++){
     const q=i/N,a=q*3.11;
     curve[i].set(mix(q*(1.07+1.45*sin(t*(1.65+4*crouch)-q*3.74)),3.13*sin(a)+q*1.42,sleep),
       mix(3.35+3.46*q-.44*sin(a*2.3)-crouch*1.1,.648+.165*sin(a),sleep),
       mix(-2.94-3.91*sin(a*.744),-3.05-1.67*sin(a*1.82)+4.65*q*q,sleep))
   }
   side.set(1,0,0);
   for(let i=0;i<=N;i++){
     const q=i/N,b=curve[i],r=(.485+.059*sin(pi*q))*(i===N?.015:i===N-1?.79:1);
     dir.subVectors(curve[min(i+1,N)],curve[max(i-1,0)]).normalize();
     next.crossVectors(dir,side).normalize();side.crossVectors(next,dir).normalize();
     for(let j=0;j<K;j++){
       const a=tau*j/K;rad.copy(side).multiplyScalar(cos(a)).addScaledVector(next,sin(a));
       norm.setXYZ(i*K+j,rad.x,rad.y,rad.z);pos.setXYZ(i*K+j,b.x+rad.x*r,b.y+rad.y*r,b.z+rad.z*r)
     }
   }
   pos.needsUpdate=norm.needsUpdate=true
 }
 function frameCat(t){
   const breath=sin(t*2.56)*.076,alert=1-sleep,rise=alert*(1-crouch*.72),bob=.135*abs(sin(stride))*speed,
     low=max(.012,.159*(1-clamp((hypot(x-bx,z-bz)-2)/2,0,1)));
   cat.position.set(x,hop+low,z);cat.rotation.y=yaw;
   shadow.position.set(x,low-.156,z);shadow.rotation.y=yaw;
   body.position.y=1.81+rise*1.96+bob+breath;body.scale.y=.803+.197*rise+.029*sin(t*2.56);
   body.rotation.x=.129*crouch+.095*sleep-.042*hop;
   head.position.set(-.75*sleep,1.988+3.68*rise+.322*crouch+breath+.51*bob,2.99+.401*crouch);
   head.rotation.set(.322*rise+.08+.094*sin(t*2.3)*alert,-.44*sleep,-.245*sleep+.124*alert*sin(2.3*t));
   look.scale.y=max(.003,alert*(.8+.2*crouch)*(1-Math.pow(max(0,cos(t*2.02)),54)));
   look.visible=alert>.14;
   for(let {s,j,o} of legs){
      const a=stride+(s*j>0?pi:0);
      o.position.set(s*(j>0?.949:1.116),.865*speed*max(0,sin(a)),j*2.14+.947*speed*cos(a)+j*(.735*sleep+.364*crouch)+hop*j*.34);
      o.scale.y=.33+.67*rise
   }
   if(state==='roam')head.rotation.y+=.56*sin(2.61*t)*(1-speed);
   if(state==='owner')head.rotation.x-=.6*min(1,age*3);
   if(state==='play'){head.rotation.x+=.34;head.rotation.y=.38*sin(t*3);legs[1].o.position.y+=max(0,sin(age*6))*.63}
   curl(t,sleep,crouch)
 }
   return frameCat
 }
 let pose;
 if(dog){
   const pup=dog47(h,bx,bz,face);cat=pup.root;
   pose=t=>{
      const lift=max(.014,.138*(1-clamp((hypot(x-bx,z-bz)-2)/2,0,1)));
      cat.position.set(x,hop+lift,z);cat.rotation.y=yaw;
      shadow.position.set(x,lift-.156,z);shadow.rotation.y=yaw;
      pup.pose(t,sleep,crouch,stride,speed,hop,state,age)
   }
 }else pose=inky();
 const xi=bx-6.7,zi=bz+2.95;
 pose(0);yield;
 // Make a small navigation graph once, when the bell is first rung.
 // Inflate each floor obstacle by the cat's reach so turning cannot put
 // its head through a wall. Chase only what she can see. Retrace to bed.
 let obstacles,nodes,home,route,refresh=0,scan=0,seen=false,stayX=bx,stayZ=bz,departed=0;
 const canStand=(x,z,margin=5.47)=>{
   if(dog?x< -66||x>49||z< -41||z>91:x< -23||x>94||z< -70||z>107)return false;
   for(const o of obstacles)if(inside(o,6000+x,6000+z,margin))return false;
   return true
 };
 const segment=(x,z,a,b)=>{
   const count=Math.ceil(hypot(a-x,b-z)/1.33);
   for(let i=1;i<=count;i++)if(!canStand(mix(x,a,i/count),mix(z,b,i/count)))return false;
   return true
 };
 function map(){
   // The toy spatial index pads by only two units. Filter full ground
   // bounds once so that the larger cat also clears adjoining cells.
   obstacles=laneWalls17.filter(o=>o.y2>.7&&o.y1<9.8&&o.x2>(dog?5926:5971)&&o.x1<6100&&o.z2>5924&&o.z1<6113);
   home={x:bx,z:bz,links:[],prev:null};
   nodes=[home];
   const g=new Map([[bx+512*bz,home]]);
   for(let u of nodes)for(let [dx,dz] of [[4,0],[-4,0],[0,4],[0,-4]]){
     const i=u.x+dx,k=u.z+dz,l=i+k*512;
     if(!canStand(i,k)||!segment(u.x,u.z,i,k))continue;
     if(!g.has(l)){
       let v={x:i,z:k,links:[],prev:null};nodes.push(v);g.set(l,v)
     }
     u.links.push(g.get(l))
   }
 }
 function plan(a,b){
   let start=home,d=Infinity;
   for(let u of nodes){
     u.prev=null;let k=(x-u.x)**2+(z-u.z)**2;
     if(k<d&&segment(x,z,u.x,u.z)){d=k;start=u}
   }
   const q=[start];start.prev=start;let goal=start;d=Infinity;
   for(let u of q){
     let k=(a-u.x)**2+(b-u.z)**2;
     if(k<d){d=k;goal=u}
     for(let v of u.links)if(!v.prev){v.prev=u;q.push(v)}
   }
   route=[goal];while(goal!==start)route.push(goal=goal.prev);
   while(route.length>1&&segment(x,z,route.at(-2).x,route.at(-2).z))route.pop()
 }
 const change=s=>{state=s;age=0;window.tmCat=s;refresh=scan=0};
 function stop(label,detail){change('home');h.toast(label,detail)}
 const faceTo=(a,b,dt)=>{
   const target=atan2(a-x,b-z),e=target-yaw;
   yaw+=clamp(atan2(sin(e),cos(e)),-dt*7,dt*7)
 };
 // Crouch, flick the white tail and lock a landing spot. No mid-air steering.
 const eye=V(),mark=V(),near=()=>hypot(x-bx,z-bz)<.216;
 // Their everyday routes have different rhythms. Keep a toy's last
 // confirmed movement separate from Pip's time-limited trail on the floor.
 // Pick a little outing from real delights in each house. The bags of
 // destinations are independent of the toy, so staying hidden doesn't
 // summon a pet. A fresh trip never immediately retraces the previous one.
 const routes48=dog?[
   // Shoes, washer, kitchen crumbs and garden scents.
   [[-70,0,0],[10,0,-100],[60,0,-70]],
   [[0,0,100],[80,0,50],[90,0,0]],
   [[-120,0,70],[-90,0,-50],[-70,0,-80]],
   [[50,0,-40],[110,0,-30],[60,0,100]],
   // Follow the trail upstairs to the laundry and the family rooms.
   [[-60,52,-20],[-90,52,50],[-50,52,80]],
   [[50,52,20],[110,52,40],[90,52,100]],
   [[-10,52,90],[40,52,10],[90,52,-80]]
 ]:[
   // Warm windows, the projection room, crumbs and the dark stalls.
   [[80,0,-20],[120,0,-90],[50,0,-90]],
   [[60,0,50],[110,0,100],[90,0,20]],
   [[10,0,100],[-50,0,70],[-110,0,30]],
   [[-10,0,-30],[-70,0,-60],[-30,0,-60]],
   // Dress circle, organ bench, moonlit bed and the puppets in the attic.
   [[-90,52,20],[-50,52,80],[-50,52,20]],
   [[-70,52,-40],[-20,52,-80],[60,52,-60]],
   [[-50,52,20],[60,52,80],[90,52,50]],
   [[-30,104,90],[-80,104,100],[-120,104,60]]
 ];
 let look48=0,stops=[],lastTrip=-1,lower=[],upper=[],downRuns=0;
 const rand48=Math.random;
 function pick48(t){
   const up=downRuns>=1||lastTrip<0&&rand48()<(dog?.39:.57);
   downRuns=up?0:downRuns+1;
   const bag=up?upper:lower;
   if(!bag.length)for(let i=0;i<routes48.length;i++)if(!!routes48[i][0][1]===up)bag.push(i);
   let i=Math.floor(rand48()*bag.length);
   if(bag[i]===lastTrip)i=(i+1)%bag.length;
   lastTrip=bag.splice(i,1)[0];
   stops=routes48[lastTrip].slice();
   if(rand48()<.43)stops.reverse();
   if(rand48()<.34)stops.splice(1,1);
   spot=0;rest=0;homeTime=t+(up?110:72);
   change('roam')
 }
 const position48=V(bx,0,bz),target48=V(),probe48=V();
 let path48=[],leg48=0,rethink48=0,tilt48=0,pose48=0;
 const onFlight48=()=>level>.01&&level<51.99||level>52.01&&level<103.99;
 function walkTo(a,b,rate,dt,y=level){
   const nav=h.bell39?.nav;
   if(!nav)return false;
   const here=position48.set(x,level,z);
   // Both residents and their animals share one walkable map. Use its
   // connected floor surfaces, clear sill widths and measured stair noses.
   if(refresh===0||leg48>=path48.length&&time>=rethink48||
      time>=refresh&&(abs(a-target48.x)+abs(b-target48.z)+abs(y-target48.y)>.4)){
     target48.set(a,y,b);
     refresh=time+.39;rethink48=time+.75;
     path48=nav.path(here,target48);leg48=0
   }
   const n=path48[leg48];
   if(!n)return true;
   const d=here.distanceTo(n);
   if(d>.001)faceTo(n.x,n.z,dt);
   const stretch=n.y!==level;
   const slope=stretch?Math.atan2(level-n.y,hypot(n.x-x,n.z-z)):0;
   const k=clamp(.29+.78*cos(yaw-atan2(n.x-x,n.z-z)),.13,1);
   const step=dt*rate*k*(stretch?.84:1);
   probe48.copy(here).lerp(n,min(1,step/max(.001,d)));
   // Approach only the automatic room sliders. Wait at a moving edge
   // until the actual panel clears the nose. A locked wall is never a path.
   for(const door of h.slides39||[]){
     if(abs(door.y-level)>3||door.u===1)continue;
     const side=door.side,across=side?'z':'x',along=side?'x':'z';
     const gap=abs(probe48[along]-door[along]);
     if(gap<5.95&&abs(probe48[across]-door.leaf.position[across])<(door.full||17.96)*.5+5.15&&
       gap<abs(here[along]-door[along]))return false
   }
   here.copy(probe48);
   tilt48=slope;
   if(d<=step+.001){here.copy(n);leg48++}
   x=here.x;level=here.y;z=here.z;
   return leg48>=path48.length
 }
 function clearLeap48(length){
   // A pounce is horizontal and cannot cut across an open stairwell.
   if(onFlight48()||!h.bell39?.nav)return false;
   return h.bell39.nav.clear(position48.set(x,level,z),probe48.set(x+sin(yaw)*length,level,z+cos(yaw)*length))
 }
 const kit=petKit47(h,dog),roll=race13?null:roller47(h,dog);
 let game=false,spot=0,rest=0,retry=0,drift=0,leaveAt=0,pass=0,called48=false;
 let sx=bx,sz=bz,sy=0,clue=-1,nextTrack=0,track=0,queue=[],announced=false,saw=false,notice=0;
 let follow=0,homeTime=0,wait=dog?6:9,wakeAfter=0,invited=false;
 const sight=(a,b,y=1)=>clearLine(eye.set(6000+x,level+(dog?3.72:4.81),6000+z),mark.set(a+6000,y,b+6000));
 const chasing=()=>['wake','sniff','stalk','coil','jump','bark'].includes(state);
 function note(a,b){sx=a;sz=b;sy=level;clue=time;refresh=0}
 function restNow(n=7){
   notice=0;pass=0;queue.length=0;retry=time+n;
   change('home')
 }
 function alert47(){
   if(announced)return;
   announced=true;
   kit.alert(x,level+(dog?2.9:3.8),z,dog?3:2.38);
   if(dog){
     for(let i of [0,.285]){
       kit.sound(278,510,.095,.105,i);
       kit.sound(514,178,.19,.085,i+.055);
       kit.sound(807,410,.152,.03,i+.025)
     }
   }else{
     kit.sound(552,938,.17,.057);kit.sound(902,373,.28,.05,.118)
   }
 }
 function rouse(a,b){
   note(a,b);announced=false;
   if(!chasing()){notice=0;leaveAt=time+(dog?14:12);change('wake')}
 }
 function hear(local,strength,kind){
   if(game||!kit.live()||time<retry||kind==='feet'||kind==='pet47'||onFlight48()||abs(local.y-level)>20||local.z< -123||
     h.cases40?.blocked||hide18.grab||state==='jump'||state==='coil'||state==='recover'||state==='bark'||state==='decoy'||state==='play')return;
   const d=hypot(local.x-x,local.z-z);
   if(d>(kind==='land'?27:kind==='shot'?61:43)*clamp(strength,.82,1.8)*(sight(local.x,local.z,local.y+.91)?1:.49))return;
   if(!chasing())rouse(local.x,local.z);
   else if(!saw)note(local.x,local.z)
 }
 h.pet47={get state(){return state},get playing(){return game},get where(){return [x,z]},get age(){return age},get alert(){return notice},get scent(){return queue.length},
   get level(){return level},get at(){return position48.set(x,level,z)},get trip(){return lastTrip},
   hear,roll};
 if(roll)h.action(roll.x,1,roll.z,dog?'Toss Pip’s ball':'Roll the film reel',()=>{
    invited=chasing()&&state!=='jump';
    roll.go();sfx('button');queue.length=0;notice=0;retry=time+9.5;
    change('decoy')
 },5.8,()=>roll.available&&kit.live()&&!game&&!['jump','bark','play','decoy'].includes(state)&&
     level<.01&&hypot(roll.x-x,roll.z-z)<69&&sight(roll.x,roll.z));
 function habit(dt,t,p){
   const height=p.y-level,away=p.z< -123||height>34||height< -5||onFlight48();
   const d=hypot(x-p.x,z-p.z);
   const motion=hypot(vel.x,vel.z),moving=motion>.95||abs(vel.y)>2.5;
   const nightOwl=hour46()>=18.4||hour46()<5.65;
   const awake=dog?!bedHour46(25):nightOwl;
   const live=kit.live(),open=kit.visible(p)&&!away;
   const o=h.bell39,home=o?.enabled&&!o.sleep46&&abs(o.p.y-level)<3&&o.stage===0&&!onFlight48();
   const owner=home&&hypot(o.p.x-x,o.p.z-z)<24&&sight(o.p.x,o.p.z,o.p.y+6);
   if(!live){notice=0;saw=false;queue.length=0}
   if(!live&&state!=='nap'&&state!=='home'){hop=0;restNow(1)}
   const cold=!open||height>7.7;
   if(!open||t<retry){saw=false;notice=0}
   if(dog&&open&&t>nextTrack&&abs(height)<.81&&grounded&&moving&&t>=retry){
     nextTrack=t+.145;
     const v=queue.at(-1);
     if(!v||hypot(v.x-p.x,v.z-p.z)>2.4)queue.push({x:p.x,z:p.z,y:level,t});
   }
   while(queue.length&&(t-queue[0].t>6.5||queue.length>34||abs(level-queue[0].y)>1))queue.shift();
   if(t>=scan&&open&&t>=retry){
     scan=t+.112;
     const f=(sin(yaw)*(p.x-x)+cos(yaw)*(p.z-z))/max(.1,d);
     saw=height<13.7&&d<(dog?39:nightOwl?65:46)&&(d<12||f>(chasing()?-.27:.11))&&sight(p.x,p.z,p.y+1.1);
   }
   if(state==='decoy'||state==='play'){
     if(!roll.out||age>8){restNow(3);return}
     if(state==='decoy'){
       const space=hypot(x-roll.x,z-roll.z);
       if(age>.22&&space>4.95)walkTo(roll.x,roll.z,dog?21.3:19,dt);
       else faceTo(roll.x,roll.z,dt);
       const near=hypot(x-roll.x,z-roll.z);
       if(near<6&&!roll.moving){
         faceTo(roll.x,roll.z,dt);change('play');
         if(invited)kit.win();invited=false
       }
     }else{
       if(age>5.82)restNow(3);
       else if(age<4.8)faceTo(roll.x+1.7*sin(3*t),roll.z,dt)
     }
     if(!away&&d<78)kit.tell(state==='play'?'Playing':'Distracted',1-age/(state==='play'?6:8));
     return
   }
   if(open&&t>=retry&&!chasing()&&state!=='recover'&&live){
     const rustle=motion>14.9&&d<(awake?35:23)&&height<9&&(saw||d<13||sight(p.x,p.z,p.y+1));
     const sniff=dog&&queue.find(v=>hypot(v.x-x,v.z-z)<(awake?19:9));
     const stare=saw&&moving&&((state!=='nap'||awake)||d<13);
     if(sniff||stare||rustle){
       notice=clamp(notice+dt*(d<8?2.7:rustle?2.04:1.2),0,1);
       if(notice===1){
         const a=sniff||p;rouse(a.x,a.z);track=sniff?.t||0
       }
     }else notice=max(0,notice-dt*1.39);
     if(notice>.03)kit.tell(dog?'Nose up':'Watching',notice)
   }
   if(chasing()&&state!=='jump'&&state!=='bark'&&(!live||t>leaveAt||away||d>114||ride||hide18.grab||o?.boxed44)){restNow();return}
   if(state==='nap'){
     if(!live)return;
     // Inky makes a few daylight rounds too, with longer naps. Pip sleeps
     // through the night unless a nearby disturbance wakes him.
     if((awake||!dog)&&age>wait&&t>=retry)pick48(t)
   }else if(state==='roam'||state==='owner'){
     if(dog&&!awake||t>homeTime||spot>=stops.length&&t>=rest){change('home');return}
     if(state==='owner'){
       if(owner)faceTo(o.p.x,o.p.z,dt);
       if(age>(dog?2.56:1.65)||!owner)change('roam');
     }else if(owner&&t>=follow&&hypot(o.p.x-x,o.p.z-z)>11&&o.speed<3){
       follow=t+23;change('owner')
     }else if(rest>t){
       const a=look48+sin((dog?3.4:.87)*t)*(dog?.46:.77);
       faceTo(x+sin(a),z+cos(a),dt*.37)
     }else{
       const [a,y,b]=stops[spot];
       const v=dog?13.1+1.85*sin(t*2.31):10.9+2.32*sin(t*.9);
       if(walkTo(a,b,v,dt,y)){
         spot++;rest=t+(dog?1.3:2.1)+rand48()*(dog?2.8:4.2);
         look48=yaw+(rand48()-.5)*2;refresh=age=0
       }
     }
   }else if(state==='home'){
     if(walkTo(bx,bz,14,dt,0)&&level===0&&hypot(x-bx,z-bz)<.25){
       faceTo(x+sin(face),z+cos(face),dt);
       if(cos(yaw-face)>.991){x=bx;z=bz;yaw=face;if(called48)retry=t+12;called48=false;wait=(dog?12:awake?15:31)+rand48()*11;change('nap')}
     }
   }else if(state==='wake'){
     faceTo(sx,sz,dt);
     kit.tell(dog?'Sniffing':'Eyes open',age/1.05);
     if(age>.93)change(dog?'sniff':'stalk')
   }else if(state==='stalk'||state==='sniff'){
     // A motionless toy isn't a new sighting for Inky. Pip can work back
     // along scuff marks until they run out at a jump or a cupboard.
     if(dog){
       while(queue.length&&(queue[0].t<track||hypot(queue[0].x-x,queue[0].z-z)<5.8))queue.shift();
       const v=queue[0];
       if(v&&hypot(v.x-x,v.z-z)<32){
         if(track!==v.t){track=v.t;note(v.x,v.z)}
       }else if(saw&&(moving||d<13)&&age>.28){if(t-clue>.2)note(p.x,p.z)}
     }else if(saw&&moving&&t-clue>.13)note(p.x,p.z);
     const direct=saw&&!cold&&height<4.4&&(dog?d<11.8:d<14.6&&(moving||t-clue<.65));
     if(direct&&age>.39){
       lockedX=p.x;lockedZ=p.z;change('coil')
     }else{
       const lost=walkTo(sx,sz,dog?16.1:nightOwl?15.2:12.5,dt,sy);
       if(lost)faceTo(sx,sz,dt*.45);
       if((lost&&t-clue>(dog?2.25:1.68))||t-clue>4.99){
         restNow(6);return
       }
       kit.tell(dog?'On your trail':moving?'Stalking':'Hold still',max(.05,1-(t-clue)/3.4))
     }
   }else if(state==='coil'){
     const charge=dog?.96:.78;
     faceTo(lockedX,lockedZ,dt);kit.tell(dog?'Bark coming':'Pounce!',age/charge,true);
     if(age>=charge){
       const len=hypot(lockedX-x,lockedZ-z);
       // Fixed landing even if the toy changes direction after the tell.
       let run=clamp(len-3.17,0,dog?8.6:11.1);
       while(run>.01&&!clearLeap48(run))run-=.43;
       dx=sin(yaw)*max(0,run);dz=cos(yaw)*max(0,run);
       if(dog&&open&&sight(lockedX,lockedZ))alert47();
       change('jump')
     }
   }else if(state==='jump'){
     const duration=dog?.39:.445;
     const k=min(1,age/duration),v=k-max(0,age-dt)/duration;
     x+=dx*v;z+=dz*v;hop=(dog?1.12:2.16)*4*k*(1-k);
     kit.tell(dog?'Bounding':'Pounce!',1-k,true);
     if(k>=1){
       hop=0;
       const ax=x+sin(yaw)*3.11,az=z+cos(yaw)*3.11;
       const caught=open&&height<1.62&&min(hypot(ax-p.x,az-p.z),hypot(x-p.x,z-p.z))<3.25&&sight(p.x,p.z,p.y+1);
       if(caught){
         F.bump(p.x-x,p.z-z,13.6,8.2);
         F.fx(ax,level+.38,az,gold,6);alert47()
       }
       pass++;
       if(dog&&announced)change('bark');else change('recover');
       if(caught||pass>=2)wakeAfter=t+5.5
     }
   }else if(state==='bark'||state==='recover'){
     if(!away)kit.tell(state==='bark'?'Woof!':wakeAfter>t&&announced?'Tagged':'Missed',1-age/1.4,state==='bark');
     if(age>1.49){
       if(!open||wakeAfter>t||pass>=2||!saw||!moving)restNow(7);
       else {note(p.x,p.z);change(dog?'sniff':'stalk')}
     }
   }
 }
 if(!dog)h.action(xi,1,zi,'Play tag with Inky',()=>{
   if(!nodes)map();
   game=true;notice=0;pass=0;tries=0;until=time+35;stayX=player.x-6000;stayZ=player.z-6000;departed=0;
   change('stretch');F.fx(xi,1.6,zi,gold,9);
   h.toast('Inky is awake','Dodge three pounces. Jump when her paws leave the floor!')
 },5.65,()=>!game&&state==='nap');
 if(!dog)h.action(xi,1,zi,'Let Inky sleep',()=>stop('Back to the mat','Inky is ready for a nap.'),4.6,()=>game&&!['nap','home','jump'].includes(state)&&time<until-1);

 if(!dog&&roll)h.action(xi,1,zi,'Call Inky back',()=>{called48=true;restNow(Infinity);h.toast('One ring for home','Inky is heading back to her mat. Ring again to play tag.')},5.65,
   ()=>!game&&!['nap','jump','home'].includes(state));
 h.tick((dt,t,p)=>{
   const visible=hypot(x-p.x,z-p.z,level-p.y)<188&&p.z> -126;
   tilt48=0;
   cat.visible=shadow.visible=visible;
   if(state==='nap'&&!visible&&!kit.live()){age+=dt;return}
   if(state==='nap'&&visible&&p.y<3.24&&!ride){
     // Soft edge of a sleeping cat. Keep the bell accessible on any side.
     const ux=sin(face),uz=cos(face),d=clamp((p.x-bx)*ux+(p.z-bz)*uz,-2.16,2.87);
     const vx=p.x-bx-d*ux,vz=p.z-bz-d*uz,dist=hypot(vx,vz);
     if(dist<2.24){
       player.x+=dist>.01?vx*(2.24-dist)/dist:uz*2.24;
       player.z+=dist>.01?vz*(2.24-dist)/dist:-ux*2.24
     }
   }
   age+=dt;
   const elapsed=dt;
   const distance=hypot(p.x-x,p.z-z);
   let pace=0,prevX=x,prevZ=z;
   if(!game)habit(dt,t,p);else{
   if(state!=='nap'&&state!=='home'&&state!=='jump'&&(t>until||ride||p.z< -115||p.y>42||distance>105))
     stop('Inky lost your trail','Ring the bell to play again.');
   if(state==='stretch'){
     faceTo(p.x,p.z,dt);
     if(age>1.72)change('stalk')
   }else if(state==='stalk'||state==='home'){
     const back=state==='home';
     if(!back&&t>=scan){
       scan=t+.145;
       seen=distance<76&&p.y<17&&clearLine(eye.set(x+6000,5.15,z+6000),mark.set(player.x,player.y+1,player.z));
       if(seen){stayX=p.x;stayZ=p.z;departed=0}
     }
     if(!back&&!seen&&(departed+=dt)>5)stop('You gave Inky the slip','Her bell is ready for another round.');
     if(!back&&seen&&distance<14.8&&p.y<5.3&&age>.34){
        lockedX=p.x;lockedZ=p.z;change('coil');
     }else{
       const a=back?bx:stayX,b=back?bz:stayZ;
       if(t>=refresh){
         refresh=t+(back?1.25:.355);
         if(canStand(a,b)&&segment(x,z,a,b))route=[{x:a,z:b}];else plan(a,b)
       }
       while(route.length>1&&hypot(route.at(-1).x-x,route.at(-1).z-z)<.22)route.pop();
       const next=route.at(-1),d=next?hypot(next.x-x,next.z-z):0;
       if(back&&near()){
         x=bx;z=bz;faceTo(x+sin(face),z+cos(face),dt);
         if(cos(yaw-face)>.994){yaw=face;change('nap')}
       }else if(d>.08){
         faceTo(next.x,next.z,dt);
         const f=min(1,dt*(back?12:17)/d);
         x=mix(x,next.x,f);z=mix(z,next.z,f);
       }else faceTo(a,b,dt)
     }
   }else if(state==='coil'){
     faceTo(lockedX,lockedZ,dt);
     if(age>.725){
       const d=max(.001,hypot(lockedX-x,lockedZ-z));
       let len=min(11,max(0,d-3.26));
       dx=sin(yaw);dz=cos(yaw);
       while(len>.01&&!segment(x,z,x+dx*len,z+dz*len))len-=.55;
       dx*=max(0,len);dz*=max(0,len);
       sfx('pad');change('jump')
     }
   }else if(state==='jump'){
     const k=min(1,age/.456),step=k-max(0,age-dt)/.456;
     x+=dx*step;z+=dz*step;hop=2.08*4*k*(1-k);
     if(k>=1){
       const ax=x+sin(yaw)*3.1,az=z+cos(yaw)*3.1;
       F.fx(ax,.5,az,gold,7);
       const caught=p.y<1.67&&min(hypot(p.x-ax,p.z-az),hypot(p.x-x,p.z-z))<3.3&&clearLine(eye.set(x+6000,2,z+6000),mark.set(player.x,player.y+1,player.z));
       if(caught){
         F.bump(p.x-x,p.z-z,14,9);stop('Tag!','Inky wins this round. Ring the bell for a rematch.')
       }else if(++tries===3){
         if(!h.get('inky38')){h.set('inky38');point(300,false);save()}
         spark(player,19,gold,5);sfx('win');stop('Too quick for Inky!','Three clean escapes. Even a cat needs a nap.')
       }else{h.toast(tries===1?'One dodge!':'Two dodges!',tries===1?'Two pounces left.':'One last leap.');change('recover')}
     }
   }else if(state==='recover'&&age>1.31)change('stalk');
   if(state==='nap'){game=false;retry=t+15;wait=19}
   }
   pace=hypot(x-prevX,z-prevZ);
   stride+=pace*.926;speed=mix(speed,clamp(pace/max(.001,dt*14),0,1),min(1,elapsed*12));
   crouch=mix(crouch,state==='coil'?1:state==='recover'?.37:state==='stalk'&&!game?.28:state==='play'?.25:0,min(1,elapsed*10));
   sleep=mix(sleep,state==='nap'?1:0,min(1,elapsed*3.5));
   pose48=mix(pose48,tilt48,1-Math.exp(-12*dt));
   if(visible&&(state!=='nap'||sleep<.995||t>=drift)){
     pose(t);drift=t+.045;
     // Keep to the side of the runner, easing back to its middle at
     // both landings. The adult and pet can safely pass on the flight.
     const u=level%52,edge=clamp(min(u,52-u)/9,0,1),lane=5.83*edge*edge*(3-2*edge);
     if(dog||level>52){cat.position.x+=lane;shadow.position.x+=lane}
     else {cat.position.z-=lane;shadow.position.z-=lane}
     cat.position.y+=level+.28*abs(pose48);
     cat.rotation.set(pose48,yaw,0,'YXZ');
     shadow.position.y+=level;
     shadow.rotation.set(pose48,yaw,0,'YXZ')
   }
 });
}


// Bell's five original barn doors roll along their own steel overhead
// tracks. Nothing happens when the resident is away.
