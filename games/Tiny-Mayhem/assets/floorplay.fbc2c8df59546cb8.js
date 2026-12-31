'use strict';
function play38(h){
 const part=h.parts[h.parts.length-1],touch=[],all=[];
 let recover=-1;
 const fx=(x,y,z,color=0xffbf28,n=12)=>{spark(h.world(x,y,z),n,color,5);sfx('pop')};
 function bump(dx,dz,power=11,lift=6){
   if(tour31||ride||active||time<recover||home26!==h)return false;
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
      if(!this.alive||h!==home26||tour31)return false;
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
   if(tour31||p.z< -126)return;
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
       if(!tour31&&near&&(p.x-a.x)**2+(p.z-a.z)**2<1.12)tip(a,t);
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
     if(start>=0||tour31||!rockets.some(a=>a.rocket.alive))return;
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
 cyl(g,50,.246,-87,1.98,.241,teal,18);
 cyl(g,50,.39,-87,1.773,.093,ivory,18);
 cyl(g,50,.452,-87,1.494,.057,red,18);
 const tin=new T.Group();
 for(let [r,z,b,c] of [[1.931,0,2.45,red],[1.971,-1.189,.161,teal],[1.971,1.19,.161,ivory],[1.827,1.282,.025,black],[1.79,1.301,.023,wood]])
   cyl(tin,0,1.993,z,r,b,c,18).rotation.x=pi/2;
 for(let j=0;j<9;j++){
   let d=group(tin,0,1.993,0);d.rotation.z=j*tau/9;
   cube(d,0,1.927,0,.67,.096,.67,ivory).rotation.y=.78
 }
 F.prop(50,.029,-91,tin,{r:1.95,cy:1.912,color:red,angle:.68,points:80});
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
    if(!tour31&&abs(p.y+.86-d.slip.position.y)<2.16&&close(p,X,Z,2.57)){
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
 trail(-132,.048,33,11,false);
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
   if(!get('fox38'))toast('Race the dominoes','Jump onto the tin before the fox gets out!')
 },4.1,()=>time-start>6);
 task('fox38','A flying entrance','Snap the striped clapper in the lantern hall. Race the dominoes to the star tin and jump on top before the fox springs out.',x0,1,84.55);
 // A low platform under the spring works the same with any hero.
 h.box(foxX,1.16,foxZ,4.25,2.32,3.6);
 tick((dt,t,p)=>{
   const a=t-start;
   if(a>7||tour31)return;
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
   if(tour31||p.y>52||p.z>39||p.x>44||p.z< -126)return;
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
    if(tour31||p.y<26||p.x<10||p.z< -36)return;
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
       if(tour31||!o.alive||p.y<61||p.x>52||p.z< -38)return;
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

// Inky, the picture house cat. A game of tag only begins at her brass bell.
// The cat has no weapon hitbox, never takes items and never gates the story.
function* pet38(h,F){
 const ink=0x191930,fur=0x282843,tip=0x3a3855,white=0xffefcf,wine=0x962143,
   ruby=0xd43750,gold=0xffb635,ear=0xb76572,nose=0xd87978,voidC=0x090c1b;
 const bx=87,bz=6,face=-1.13;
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
 const cat=G();h.live.add(cat);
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
   ov(eyes,s*.798,0,1.997,.27,.37,.119,0xffbf5b).rotation.y=.37*s;
   ov(eyes,s*.798,-.004,2.099,.061,.336,.08,voidC);
   ov(eyes,s*.798-.08,.154,2.169,.063,.061,.05,white,9)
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
 let x=bx,z=bz,yaw=face,sleep=1,crouch=0,stride=0,speed=0,hop=0,age=0,state='nap',lockedX,lockedZ,until=0,tries=0,dx=0,dz=0;
 const shadow=G();h.live.add(shadow);
 yShade11(shadow,0,.181,0,6.74,9.96,.72);
 function pose(t){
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
   curl(t,sleep,crouch)
 }
 pose(0);yield;
 // Make a small navigation graph once, when the bell is first rung.
 // Inflate each floor obstacle by the cat's reach so turning cannot put
 // its head through a wall. Chase only what she can see. Retrace to bed.
 let obstacles,nodes,home,route,refresh=0,scan=0,seen=false,stayX=bx,stayZ=bz,departed=0;
 const canStand=(x,z,margin=5.47)=>{
   if(x< -23||x>94||z< -70||z>107)return false;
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
   obstacles=laneWalls17.filter(o=>o.y2>.7&&o.y1<9.8&&o.x2>5971&&o.x1<6100&&o.z2>5924&&o.z1<6113);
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
 h.action(xi,1,zi,'Play tag with Inky',()=>{
   if(!nodes)map();
   tries=0;until=time+35;stayX=player.x-6000;stayZ=player.z-6000;departed=0;
   change('stretch');F.fx(xi,1.6,zi,gold,9);
   h.toast('Inky is awake','Dodge three pounces. Jump when her paws leave the floor!')
 },5.65,()=>!tour31&&state==='nap');
 h.action(xi,1,zi,'Let Inky sleep',()=>stop('Back to the mat','Inky is ready for a nap.'),4.6,()=>!tour31&&!['nap','home','jump'].includes(state)&&time<until-1);
 const faceTo=(a,b,dt)=>{
   const target=atan2(a-x,b-z),e=target-yaw;
   yaw+=clamp(atan2(sin(e),cos(e)),-dt*7,dt*7)
 };
 // Crouch, flick the white tail and lock a landing spot. No mid-air steering.
 const eye=V(),mark=V(),near=()=>hypot(x-bx,z-bz)<.216;
 h.tick((dt,t,p)=>{
   const visible=p.y<44&&hypot(x-p.x,z-p.z)<142&&p.z> -126;
   cat.visible=shadow.visible=visible;
   if(state==='nap'&&!visible)return;
   if(state==='nap'&&visible&&p.y<3.24&&!ride&&!tour31){
     // Soft edge of a sleeping cat. Keep the bell accessible on any side.
     const ux=sin(face),uz=cos(face),d=clamp((p.x-bx)*ux+(p.z-bz)*uz,-2.16,2.87);
     const vx=p.x-bx-d*ux,vz=p.z-bz-d*uz,dist=hypot(vx,vz);
     if(dist<2.24){
       player.x+=dist>.01?vx*(2.24-dist)/dist:uz*2.24;
       player.z+=dist>.01?vz*(2.24-dist)/dist:-ux*2.24
     }
   }
   age+=dt;
   if(state==='nap'&&age<.041)return;
   const elapsed=state==='nap'?age:dt;
   if(state==='nap')age=0;
   const distance=hypot(p.x-x,p.z-z);
   let pace=0,prevX=x,prevZ=z;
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
   pace=hypot(x-prevX,z-prevZ);
   stride+=pace*.926;speed=mix(speed,clamp(pace/max(.001,dt*14),0,1),min(1,elapsed*12));
   crouch=mix(crouch,state==='coil'?1:state==='recover'?.37:0,min(1,elapsed*10));
   sleep=mix(sleep,state==='nap'?1:0,min(1,elapsed*3.5));
   if(visible)pose(t)
 });
}


function* bakeHome26(h){
 h.backX=h.num===25?20:h.num===26?0:-27;
 h.voids37=h.num===25?[-36,-14,-100,-34]:h.num===26?[-28,35,-103.25,-63.75,-18,18,33,101]:[-150,-84,-125,-31,-114,-30,-11,9,-150,-66,35,103];
 if(h.num===25)yield* shellBell37(h);else if(h.num===26)yield* shellPilot37(h);else if(h.velvet36)yield* shellVelvet37(h);else yield* mansionShell26(h);
 yield;
 if(!h.velvet36)mice26(h);
 h.action(0,1.4,122,h.court?'Back to Buttercup':'Back to Finch Lane',()=>outside26(false),7.1);
 if(!h.court&&!h.velvet36)h.action(148,1.4,0,'Squeeze through',()=>outside26(true),5.8);
 if(h.role==='racer')bike28(h);
 if(h.role==='pilot'){fly28(h);yield* sunday34(h)}
 if(!h.velvet36)life28(h);
 yield;
 if(h.velvet36){
   h.side=[-133,.08,101,pi*.5];
   yield* velvet36(h);
   yield* east36(h)
 }else if(h.court)yield* courtRooms26(h);
 else if(h.air)yield* airRooms26(h);else yield* bellsRooms26(h);
 if(!h.court){
   h.room(-5,'Floor play');const F=play38(h);
  if(h.num===25)yield* floorBell38(h,F);
  if(h.num===26)yield* floorAir38(h,F);
  if(h.num===28)yield* floorVel38(h,F);
  if(h.num===28)yield* pet38(h,F);
 }
 if(h.pin&&!h.tasks.some(a=>a.id===h.pin&&!h.get(a.id)))h.pin=null;
 if(!h.court){
   yield* yard37(h);
   h.action(h.backX,1,-120,'Go into the garden',()=>{h.jump(h.backX,.22,-143,0)},6.6,()=>player.z>5874);
   h.action(h.backX,1,-133,'Back inside',()=>h.jump(h.backX,.14,-114,pi),7.6,()=>player.z<5874);
   planSetup37(h);
   yield* faces37(h)
 }
 for(let part of h.parts){
   yield;
   const geo=yield* batch18(part.g,false,part.i<0?58:80,!h.court);
   if(!h.court){
     part.static34=geo.children;
     const {sx,sz,i}=part,Y=i<4?0:52;
     if(i>=0)part.bounds34=new T.Box3(V(95*sx-55,Y-1,69*sz-56),V(95*sx+55,Y+50,69*sz+56));
     for(const o of part.static34){
       // A separate residence owns these tiles. Do not run street visibility
       // on them after the door and gallery tests.
       o.userData.streetTile19=false;
       o.geometry.computeBoundingBox();o.geometry.boundingBox.expandByScalar(.62);
       o.userData.foot34=o.geometry.boundingBox.clone().translate(h.world(0,0,0))
     }
   }
   part.holder.add(geo,part.live);part.g.clear();part.g=null;
   h.baked=(h.baked||0)+1;
 }
 h.g=h.live=null
}
function insideTick26(dt){
 let h=home26,p=h.pos();
 if(p.y< -15||p.y>(h.velvet36?159:115)||abs(p.x)>(h.velvet36&&p.x>149&&p.y>48&&p.y<103&&abs(p.z)<14?170:153)||p.z>(h.velvet36?147:128)||p.z<(h.court?-128:-297)){if(!h.court&&p.z< -126)h.jump(h.backX,.22,-143,0);else h.jump(...h.spawn);p=h.pos()}
 for(let cb of h.ticks)cb(dt,time,p);
 for(let o of h.targets){
   if(!o.alive&&time>o.until){o.state=0;o.alive=true}
   o.obj.visible=o.alive&&player.distanceToSquared(o.center)<157*157
 }
}
function insideFrame26(){
 const h=home26,p=h.pos();
 const dark=night;
 scene.fog.color.setHex(dark?0x384969:0xffedd4);scene.fog.density=dark?.0044:.00262;
 renderer.setClearColor(dark?0x151f3f:0x85c9f5);
 sky.color.setHex(dark?0xbbbdf5:0xfffaff);sky.groundColor.setHex(dark?0xc982a3:0xffc097);sky.intensity=dark?1.24:1.74;
 sun.color.setHex(dark?0xffbd8a:0xffe9c2);sun.intensity=dark?1.24:2.26;
 fill.color.setHex(dark?0x8896ff:0xa7d4ff);fill.intensity=dark?.5:.61;
 for(let r of rides)r.obj.visible=r===ride||ownsRide13(r.i)&&r.obj.position.x>5000&&r.obj.position.distanceToSquared(player)<23800;
 if(!h.court)return;
 // At an open landing both storeys are visible. Within enclosed rooms the other
 // storey is occluded by a continuous slab. Keep a wide margin around doors.
 const room=address26(h,player),enclosed=room>=0&&abs(p.z)>27&&abs(p.x)>52;
 for(let part of h.parts){
  let i=part.i;if(i<0)continue;
  
  const higher=i>=4;
  part.holder.visible=!(enclosed&&higher!==(p.y>49))
 }
}
function pin26(h,id){h.pin=id;h.set('_pin',id||0)}
function current26(h){
 if(h.roomPin!=null){let i=h.roomPin;
 if(h.places37&&i!==address26(h,player)){
   let [f,x,z]=h.places37[i];return {title:h.names[i],text:i===8?'Through the back door':h.labels37[f],p:L17(x,52*f+1,z)}
 }
 if(h.velvet36&&(i===0||i===4)&&i!==address26(h,player))return {title:h.names[i],text:'Use the west passage off the stair hall.',p:L17(-94,i?53:1,-18)};if(i===address26(h,player))h.roomPin=null;else return {title:h.names[i],text:i<4?"Downstairs":"Upstairs",p:L17(i%2?46:-46,i>=4?53:1,i%4<2?-61:61)}}
 let a=h.tasks.find(o=>h.pin===o.id&&!h.get(o.id));
 if(!a)return {title:h.name,text:'Open Missions to choose a lead, or Map to see each floor.',p:null};
 let p=a.route?a.route():a.id==='windup'?h.mice.find(o=>o.alive)?.center||a.p:a.p;
 return {...a,text:typeof a.hint==='function'?a.hint():a.hint,p}
}
function hud26(){
 const h=home26,n=h.tasks.filter(a=>h.get(a.id)).length,total=h.tasks.length,task=current26(h);
 $('taskName').textContent=task.title;$('taskNow').textContent=n+'/'+total;$('progress').style.width=100*n/total+'%';
 if(!task.p)return null;
 if(h.places37){
   const from=floor37(player.y),to=floor37(task.p.y),out=player.z<5874,want=task.p.z<5874;
   if(out&&!want)return L17(h.backX,1,-132);
   if(from!==to){
     const up=to>from;
     let stair=h.stairs[h.velvet36?(up?from:from-1):up?0:h.stairs.length-1];
     if(stair){
       if(h.num===26&&player.y>23&&player.y<31&&abs(player.x-6019)<21&&player.z<5938)stair=h.stairs[up?1:0];
       let d=(player.x-stair.x)*stair.dx+(player.z-stair.z)*stair.dz,
         w=(player.x-stair.x)*stair.dz-(player.z-stair.z)*stair.dx,
         on=abs(w)<stair.w+1&&abs(player.y-stair.y-clamp(d/stair.len,0,1)*stair.h)<4&&d>-4&&d<stair.len+4;
       const k=on?+up:+!up;
       return V(stair.x+k*stair.len*stair.dx,stair.y+k*stair.h+1,stair.z+k*stair.len*stair.dz)
     }
   }
   if(!out&&want)return L17(h.backX,1,-120);
   return task.p.distanceToSquared(player)>16?task.p:null
 }
 if(h.stairs.length&&(player.y<3&&task.p.y>=51.9||player.y>=51.9&&task.p.y<51.9)){
   let stair=h.stairs[player.y<51.9?0:h.stairs.length-1];
   const landing=V(stair.x,stair.y,stair.z).addScaledVector(V(stair.dx,stair.h/stair.len,stair.dz),player.y<51.9?0:stair.len);
   if(landing.distanceToSquared(player)>24)return landing
 }
 return task.p.distanceToSquared(player)>16?task.p:null
}
// An enclosed room has two real door openings. Use the same camera frustum as
// the tiled geometry and err on the side of keeping a whole room at thresholds.
function portal29(view,x,y,z,upper,r,k){
 const u=view.min.x-6000,v=view.max.x-6000,a=view.min.z-6000,b=view.max.z-6000;
 if(k===0?x*r.sx>43:z*r.sz>17)return false;
 if(!clipper11.intersectsBox(view))return false;
 if(upper?y>=48:y<=54)return true;
 const e=upper?50:52,t0=(e-y)/((upper?97:-1)-y),t1=(e-y)/((upper?51:45)-y);
 let X0=x+(u-x)*(u<x?t1:t0),X1=x+(v-x)*(v>x?t1:t0);
 let Z0=z+(a-z)*(a<z?t1:t0),Z1=z+(b-z)*(b>z?t1:t0);
 return X0<25&&X1> -25&&Z0<25&&Z1> -101||X0<20&&X1> -20&&Z0<90&&Z1>38
}
// Conservative projected intervals. A static batch is hidden only if its box
// misses every portal. Tests are in house space and include a margin at jambs.
function vista34(h,x,y,z){
 function projects(q,lo,hi,t0,t1,l,r){
   return q+(lo-q)*(lo<q?t1:t0)<=r&&q+(hi-q)*(hi>q?t1:t0)>=l
 }
 function canSee(r,b){
   const u=b.min,v=b.max;
   if((y<48&&u.y>52||y>55&&v.y<50)&&!(h.velvet36&&x< -33&&z>8)&&!(h.velvet36&&r&&(r.i===2||r.i===6))){
     const t0=(51-y)/((y<48?v.y:u.y)-y),t1=(51-y)/((y<48?u.y:v.y)-y);
     if(!projects(x,u.x,v.x,t0,t1,h.velvet36?-36:-26,26)||!(projects(z,u.z,v.z,t0,t1,-104,27)||projects(z,u.z,v.z,t0,t1,29,104)))return false
   }
   if(!r||r.inside34)return true;
   // At each inside wall, project both extents of the batch onto the
   // door plane. Include the entire aperture and a generous trim allowance.
   if(r.side34){
     const a=r.sx*(r.sx<0?v.x:u.x),b=r.sx*(r.sx<0?u.x:v.x),p=x*r.sx;
     if(p>35||a<39)return true;
     const t0=(39-p)/(b-p),t1=(39-p)/(a-p),l=r.portals[0];
     if(projects(z,u.z,v.z,t0,t1,l.min.z-6001,l.max.z-5999)&&projects(y,u.y,v.y,t0,t1,l.min.y-1,l.max.y+1))return true
   }
   if(r.back34){
     const a=r.sz*(r.sz<0?v.z:u.z),b=r.sz*(r.sz<0?u.z:v.z),p=z*r.sz;
     if(p>9||a<13)return true;
     const t0=(13-p)/(b-p),t1=(13-p)/(a-p),l=r.portals[1];
     if(projects(x,u.x,v.x,t0,t1,l.min.x-6001,l.max.x-5999)&&projects(y,u.y,v.y,t0,t1,l.min.y-1,l.max.y+1))return true
   }
   return false
 }
 for(let r of h.parts){
   const room=r.i>=0;
   if(room){
     const up=r.i>=4;
     r.inside34=x*r.sx>35&&z*r.sz>9&&y>(up?48:-5)&&y<(up?110:55);
     r.side34=x*r.sx<43&&clipper11.intersectsBox(r.portals[0]);
     r.back34=r.portals.length===2&&z*r.sz<17&&clipper11.intersectsBox(r.portals[1]);
     if(h.velvet36&&(r.i===2||r.i===6)){
       r.inside34=(x< -34&&z>8)||h.parts.some(w=>(w.i===2||w.i===6)&&clipper11.intersectsBox(w.portals[0]))
     }
     r.holder.visible=r.inside34||((r.side34||r.back34)&&canSee(r,r.bounds34));
     if(!r.holder.visible)continue
   }
   if(!r.static34)continue;
   for(const m of r.static34)m.visible=canSee(room?r:null,m.geometry.boundingBox)&&clipper11.intersectsBox(m.userData.foot34)
 }
}

// Resolve flush layers once, before merging. Use the finished faces in house
// coordinates, so a rotated fitted cabinet is treated like one on the other wall.
// Shared source geometry and collision dimensions must stay untouched.
function* faces37(h){
 const axes=["x","y","z"],faces=new Map(),q=new T.Box3(),normal=V();
 let tested=0,lifted=0;
 for(const part of h.parts){
   part.g.updateWorldMatrix(true,true);
   let list=[];part.g.traverse(m=>{if(m.isMesh)list.push(m)});
   for(const m of list){
     const geo=m.geometry,mat=m.material,plane=geo.type==='PlaneGeometry';
     if((!plane&&geo.type!=='BoxGeometry')||mat.transparent||mat.opacity<1)continue;
     if(!(++tested%240))yield;
     const a=m.matrixWorld.elements;
     // Cardinal walls and decals only. Curved and skewed joinery is authored by hand.
     if([0,4,8].some(i=>+(abs(a[i])>.0001)+ +(abs(a[i+1])>.0001)+ +(abs(a[i+2])>.0001)!==1))continue;
     if(!geo.boundingBox)geo.computeBoundingBox();
     q.copy(geo.boundingBox).applyMatrix4(m.matrixWorld);
     if(plane)normal.set(0,0,1).transformDirection(m.matrixWorld);
     for(let i=0;i<3;i++){
       const n=axes[i],u=axes[(i+1)%3],v=axes[(i+2)%3];
       const x=q.min[u],z=q.min[v],X=q.max[u],Z=q.max[v];
       if(X-x<.038||Z-z<.038)continue;
       for(let d of [-1,1]){
        if(plane&&normal[n]*d<.999)continue;
        const y=(d===1?q.max:q.min)[n];
        const key=Math.round(y*1000)*8+i*2+(d>0?1:0);
        let bin=faces.get(key);if(!bin)faces.set(key,bin=[]);
        bin.push({m,mat,x,z,X,Z,y,d,n,area:(X-x)*(Z-z),order:0,plane})
       }
     }
   }
 }
 let rows=0;
 for(const bin of faces.values()){
   if(bin.length<2)continue;
   if(!(++rows%180))yield;
   bin.sort((a,b)=>a.x-b.x||b.area-a.area);
   // Area priority gives small inlays the front layer. Stable order for ties.
   for(let i=0;i<bin.length;i++){
     const a=bin[i];
     for(let j=i+1;j<bin.length;j++){
       const b=bin[j];if(b.x>=a.X-.012)break;
       if(b.z>=a.Z-.012||b.Z<=a.z+.012||(a.mat===b.mat&&!a.mat.map||!a.mat.map&&!b.mat.map&&a.mat.type===b.mat.type&&a.mat.color.equals(b.mat.color))||a.m===b.m)continue;
       const small=a.area<b.area?a:b,big=small===a?b:a;
       (small.behind||(small.behind=[])).push(big)
     }
   }
   bin.sort((a,b)=>b.area-a.area);
   for(const a of bin)if(a.behind){
     for(const b of a.behind)a.order=max(a.order,b.order+1);
     (a.m.userData.separate37||(a.m.userData.separate37=[])).push([a.n,a.y,a.d*.022*Math.min(4,a.order)]);
     lifted++
   }
 }
 h.surfacePass37={tested,lifted}
}
function visible26(h){
 if(!h.court){
  const out=player.z<5874;
  // A sight line must cross a real aperture to reach another storey.
  // Project the whole expanded tile, including its far edges. A tile that
  // straddles a landing never qualifies for occlusion at that landing.
  const ox=camera.position.x-6000,oy=camera.position.y,oz=camera.position.z-6000;
  const see37=q=>{
    if(!clipper11.intersectsBox(q))return false;
    if(out)return true;
    const lo=q.min,hi=q.max;
    if(lo.z<5873||hi.z>6146||lo.x<5849||hi.x>6170)return true;
    function opening(y,holes){
       if(!(oy<y-2&&lo.y>y+1||oy>y+2&&hi.y<y-1))return true;
       const s=(y-oy)/(lo.y-oy),t=(y-oy)/(hi.y-oy);
       const a=lo.x-6000-ox,b=hi.x-6000-ox,u=lo.z-6000-oz,v=hi.z-6000-oz;
       const x=ox+min(a*s,a*t)-3,X=ox+max(b*s,b*t)+3,z=oz+min(u*s,u*t)-3,Z=oz+max(v*s,v*t)+3;
       for(let k=0;k<holes.length;k+=4)if(X>holes[k]&&x<holes[k+1]&&Z>holes[k+2]&&z<holes[k+3])return true;
       return false
    }
    return opening(51,h.voids37)&&(!h.velvet36||opening(103,[-8,12,9,93]))
  };

  for(let r of h.parts){
   r.holder.visible=r.i===-3?out:out?r.i<0&&r.i!==-5:true;
   if(r.holder.visible&&r.static34)for(let m of r.static34)m.visible=see37(m.userData.foot34)
   if(r.i===-5&&r.holder.visible&&h.play38){
     // Project each small moving target through real stair and atrium openings.
     // This keeps the opposite storey quiet without popping at the top step.
     const bounds=h.play38.bounds||(h.play38.bounds=new T.Box3());
     for(const o of h.play38.all){
       const radius=max(o.r*1.7,o.h*.64)+1.75;
       bounds.min.copy(o.center).addScalar(-radius);
       bounds.max.copy(o.center).addScalar(radius);
       o.obj.visible=o.alive&&player.distanceToSquared(o.center)<185*185&&see37(bounds)
     }
   }
  }
  return
 }
 const x=camera.position.x-6000,z=camera.position.z-6000,y=camera.position.y;
 if((h.velvet36||h.role==='pilot')&&h.baked===h.parts.length)return vista34(h,x,y,z);
 const inWing=abs(x)>42.5&&abs(z)>16.5;
 for(let r of h.parts)if(r.i>=0){
  const upper=r.i>=4,inside=x*r.sx>35&&z*r.sz>9&&y>(upper?48:-5)&&y<(upper?110:55);
  if(h.role==='racer'){
   const hidden=abs(x)<9.44&&z> -98.16&&z< -61.4&&y<20;
   r.holder.visible=!hidden&&(inside||portal29(r.portals[0],x,y,z,upper,r,0)||r.portals.length>1&&portal29(r.portals[1],x,y,z,upper,r,1));
   continue
  }
  // A second well admits views of both floors. Keep portal testing on
  // the far side of the shaft so the hall never looks into an empty room.
  const atrium=h.role==='pilot'&&!inWing&&z> -34&&r.sz===1;
  const behindSlab=!atrium&&(upper?y<48:y>55)&&(inWing||x*r.sx>27||z>26&&r.sz===1||z< -104&&r.sz<0);
  r.holder.visible=inside||!behindSlab&&(r.portals.some(v=>clipper11.intersectsBox(v)))
 }
}

// A folded, address-specific floor guide. Markers are optional and use real room doors.
let porchRoute26=0;
function residenceButton26(n){
 const info=residence26(n);
 if(!info)return '';
 return '<button class="houseFind26" data-act="visitFind'+n+'">'+(porchRoute26===n?'Hide entrance':(info.court?'Side door':'House door'))+'</button>'
}
function porchHUD26(){
 const info=residence26(porchRoute26);
 if(!info||isCourt18()!==info.court){porchRoute26=0;return}
 let p=V(...approach26(info));p.z+=info.court?0:info.velvet36?3:info.air?6:-7;
 if(info.court)p.x+=(info.lot<3?1:-1)*4;
 if(player.distanceToSquared(p)<18){porchRoute26=0;return}
 $('taskName').textContent=info.name;$('taskNow').textContent='Nº'+info.num;$('progress').style.width='100%';
 return p
}
function stamp26(kind){
 let paths=['M4 20V8L15 2 26 8V27H4Z M13 26V16H19V26','M3 6H11V12H18V18H25V25H3Z','M8 26V3L26 9L8 16','M15 2L19 10L28 11L21 18L23 27L15 23L7 27L9 18L2 11L11 10Z','M2 14L11 23L28 6','M7 3H23V27H7ZM17 16H19','M4 7L11 4L19 7L26 4V23L19 26L11 23L4 26ZM11 4V23M19 7V26'];
 return '<svg viewBox="0 0 30 30" aria-hidden="true"><path d="'+paths[kind]+'" fill="'+(kind===4?'none':kind===3?'#ffcf20':'#fff1d6')+'" stroke="#101d3b" stroke-width="2.7" stroke-linejoin="round" stroke-linecap="round"/></svg>'
}
function tag26(h,view){
 const btn=(a,t)=>'<button data-act="visit'+a+'">'+t+'</button>',n=h.tasks.filter(t=>h.get(t.id)).length;
 return '<div class="tags26"><b>'+stamp26(0)+safe16(h.name)+' <em>'+n+' / '+h.tasks.length+'</em></b>'+
 (h.pin||h.roomPin!=null?btn('Off','Unpin'):'')+btn(view?'Book':'Map',stamp26(view?3:6)+(view?'Missions':'Floors'))+
 btn('Street',stamp26(5)+'Outside')+'</div>'
}
// Address-specific wayfinding. The marker's floor, position on the drawing,
// and waypoint are derived from the same entry. Front path is at the bottom.
const floor37=y=>y>=101.6?2:y>=49.6?1:0;
function planSetup37(h){
 const bell=h.num===25,air=h.num===26;
 const pts=bell?[[-116,-21], [55,-40],[-63,52],[62,52],[-58,-21],[52,-35],[-50,61],[59,46]]:
 air?[[-55,-57],[58,-45],[-57,59],[48,61],[-52,-58],[46,-61],[-48,61],[53,50]]:
 [[-49,-60],[55,-54],[-45,63],[49,45],[-55,94],[48,-61],[-52,55],[48,61]];
 const places=h.places37=pts.map(([x,z],i)=>[i===4&&h.velvet36?2:+(i>=4),x,z]);
 const add=(t,f,x,z)=>{h.names.push(t);places.push([f,x,z])};
 add(h.gardenName,0,h.backX,-143);
 if(bell){
  add('Washhouse',0,17,-89);add('Washroom',0,118,0);
  add('The quilt room',1,3,87);add('Shower room',1,13,-55);add('Mudroom',0,-72,1)
 }else if(air){
  add('Tile washroom',0,-7,-24);add('Laundry',0,15,-24);
  add('Finch’s cabin',1,-11,-25);add('Garden vestibule',0,0,-113);add('Gull Rock',1,-72,0)
 }else{
  add('Washhouse',0,-19,-87);add('Tiled bath',1,99,0);add('Organ gallery',1,-54,-67);
  add('Tower library',0,-96,130);add('Lost property',0,-130,1);add('Tower lookout',1,-96,130)
 }
 add('Front door',0,0,114);
 h.labels37=bell?['Family floor','Quilt gallery']:air?['Compass court','Flight loft']:['The stalls','The circle','Under the gables'];
}
function room37(h,p){
 const x=p.x-6000,z=p.z-6000,f=floor37(p.y),a=abs(x);
 if(z< -126)return 8;
 if(!f&&z>=102&&a<16)return h.places37.length-1;
 if(h.num===25){
  if(f){
   if(z>=78&&a<39)return 11;
   if(x>=-13&&x<=37&&z<=-47&&z>=-99)return 12;
  }else{
   if(z< -80&&x>=-13&&x<39)return 9;
   if(abs(z)<13&&x>111)return 10;
   if(abs(z)<13&&x< -39)return 13
  }
 }else if(h.num===26){
  if(x>=-25&&x<=25&&z<=-13&&z>=-60)return f?11:x<=5?9:10;
  if(!f&&a<39&&z<=-103)return 12;
  if(f&&x< -39&&abs(z)<13)return 13
 }else{
  if(f===2)return x< -39?4:-1;
  if(z>124&&x<-75&&x>-117)return f?14:12;
  if(f){
    if(z<-31&&x>=-84&&x<-10)return 11;
    if(x>88&&abs(z)<13)return 10;
    if(x<-39&&z>=10)return 6;
    if(x>39&&abs(z)>13)return z>0?7:5
  }else{
    if(x<=-39&&z<=-13)return 0;
    if(x>=-39&&x<=33&&z< -70)return 9;
    if(x>33&&z<=-13)return 1;
    if(x< -39&&z>=13)return 2;
    if(x>33&&z>=13)return 3;
    if(x<-114&&abs(z)<13)return 13
  }
  return -1
 }
 return a>38.7&&abs(z)>12.7?(f?4:0)+(x>0?1:0)+(z>0?2:0):-1
}
function plan37(h){
 const here=room37(h,player),goal=current26(h).p,at=goal?room37(h,goal):h.roomPin,air=h.num===26,bell=h.num===25;
 const walls=bell?['M-39 -125V-13H-108M-124 -13H-150M-150 13H-39M-39 87V125M39 84V125M39 -125V-79M-13 -103V-80H9M25 -80H39M40 -13H80M108 -13H150M40 13H80M108 13H150M111 -13V-5M111 5V13',
 'M-39 -125V-13H-50M-66 -13H-150M-150 13H-39V53M-39 69V125M-39 78H-5M11 78H39V125M5 -47H-13V-99H37V-47H21M89 -13H150M83 13H150']:
 air?['M-150 -13H-116M-150 13H-49M-39 86V125M39 125V69M39 53V13H150M-25 -13V-60H25V-13M5 -60V-13M-25 -13H-15M1 -13H5',
 'M-25 -13V-60H25V-13H-3M-19 -13H-25M-150 13H-39V53M-39 69V125M-150 -13H-114M-76 -13H-46M44 -13H78M111 -13H150M44 13H119']:
 ['M-39 -125V-80M-39 -52V-13H-150M-39 -70H-32M-6 -70H33V-78M33 -102V-125M-37 13V36M-37 98V125M99 -13H150M99 13H150M42 21L29 41M29 91L42 111',
 'M39 -125V-69M39 -53V-13H150M39 125V69M39 53V13H150M88 6V13M88 -9V-13',
 'M-39 9V80M-39 108V125'];
 const symbol=(x,z,w,d,vertical)=>{
   let s='<rect x="'+x+'" y="'+z+'" width="'+w+'" height="'+d+'" rx="2" fill="#ffba49"/>';
   for(let j=1;j<10;j++)s+='<path stroke="#794235" stroke-width="2.2" d="'+(vertical?'M'+x+' '+(z+d*j/10)+'h'+w:'M'+(x+w*j/10)+' '+z+'v'+d)+'"/>';
   return s
 };
 function level(title,f){
   const outline=h.velvet36?f===2?'M-150 9H24V125H-150Z':'M-150 -125H150V125H-76V135L-86 145H-106L-116 135V125H-150Z':'M-150 -125H150V125H-150Z';
   const stairs=bell?symbol(-36,-100,22,84,true):air?symbol(-28,-103,43,19)+symbol(-28,-83,43,19)+'<path fill="#ffba49" d="M15 -103H34V-64H15Z"/>':
    (f!==2?symbol(-114,-11,84,20):'')+(f!==0?symbol(-8,9,20,84,true):'');
   let pins='',legend='';
   h.places37.forEach(([story,x,z],i)=>{
    if(story!==f)return;
    let label=safe16(h.names[i]),loc=here===i,pin=at===i,cls=loc?'you26':pin?'aim26':'';
    const n=i+1,A=air?[[ -95,-68 ],[94,-70],[-98,66],[96,65],[-99,-62],[90,-68],[-89,63],[98,69]]:
     bell?[[-96,-71],[93,-70],[-88,61],[98,70],[-86,-70],[97,-68],[-105,77],[97,70]]:
     [[-91,-58],[91,-71],[-99,61],[94,65],[-94,65],[101,-67],[-44,53],[97,63]];
    if(i<8)[x,z]=A[i];
    if(i===8)z=-149;
    if(air&&i===9){x=-14;z=-45}if(air&&i===10){x=15;z=-20}
    if(i===h.places37.length-1)z=112;
    let btn=' data-act="visitRoom'+i+'" class="'+cls+'"';
    pins+='<button '+btn+' style="left:'+((x+166)/332*100)+'%;top:'+((z+169)/332*100)+'%" aria-label="'+label+'">'+n+'</button>';
    legend+='<button '+btn+'><i>'+n+'</i>'+label+'</button>'
   });
   const voids=f===1&&h.velvet36?'<path fill="#162b45" d="M-150 -125H-84V-31H-150ZM-150 35H-66V103H-150Z"/>':f===1&&air?'<path fill="#162b45" d="M-18 33H18V101H-18Z"/>':'';
   const curve=h.velvet36&&!f?'<circle cx="0" cy="66" r="31" fill="none" stroke="#ffe0a3" stroke-width="3"/>':h.velvet36&&f===1?'<path fill="#54cfc9" stroke="#ffefcb" stroke-width="3" d="M147 -13H165V13H147"/>':'';
   const garden=f?'':'<path fill="#5ebf9e" d="M-149 -165H149V-129H-149Z"/><path stroke="#fff2cd" stroke-width="13" d="M'+h.backX+' -136v18"/>';
   let dot='';
   if(floor37(player.y)===f&&here===-1)dot='<circle cx="'+(player.x-6000)+'" cy="'+(player.z-6000)+'" r="8" fill="#17e1fd" stroke="#071e35" stroke-width="4"/>';
   return '<section><div class="print37"><svg viewBox="-166 -169 332 332" aria-hidden="true"><path fill="'+(f?'#7094b7':'#5596aa')+'" stroke="#ffefcb" stroke-width="4" d="'+outline+'"/>'+garden+curve+voids+stairs+'<path stroke="#fff2dd" fill="none" stroke-width="4" d="'+walls[f]+'"/>'+dot+'</svg>'+pins+'</div><div><strong>'+title+'</strong><div class="index37">'+legend+'</div></div></section>'
 }
 return '<article class="atlas26 chart37">'+tag26(h,true)+'<footer>'+safe16(roomName26(h,player))+' &nbsp; • &nbsp; Tap a room for directions</footer><main>'+h.labels37.map(level).join('')+'</main></article>'
}
function atlas26(h){
 if(h.places37)return plan37(h);
 const here=address26(h,player),target=h.pin?current26(h).p:null,at=target?address26(h,target):h.roomPin,
 row=(index)=>{
   const loc=index===here,on=index===at,num=h.tasks.filter(a=>address26(h,a.p)===index&&h.get(a.id)).length;
   return '<button data-act="visitRoom'+index+'" class="'+(on?'aim26 ':'')+(loc?'you26':'')+'"><span>'+safe16(h.names[index])+'</span>'+
   (loc?'<small>● You are here</small>':on?'<small>⚑ Tracking</small>':num?'<small>★ '+num+' solved</small>':'')+'</button>'
 };
 const level=(i)=>'<section><strong>'+(i?'Upstairs':'Downstairs')+'</strong><div class="plan26">'+row(i)+'<div>'+stamp26(1)+'</div>'+row(i+1)+row(i+2)+'<div>'+(here<0&&(player.y>49)===!!i?'<b>●</b>':i?'✦':stamp26(5))+'</div>'+row(i+3)+'</div></section>';
 return '<article class="atlas26">'+tag26(h,true)+'<main>'+level(0)+level(4)+'</main><footer>Tap a room for directions &nbsp; • &nbsp; '+safe16(roomName26(h,player))+'</footer></article>'
}
function journal26(h){
 let items=h.tasks.map((a,j)=>({a,j,done:h.get(a.id),unlocked:a.available(),pin:h.pin===a.id}));
 const rank=b=>b.done?4:b.pin?0:!b.unlocked?3:address26(h,b.a.p)===address26(h,player)?1:2;
 return '<article class="atlas26">'+tag26(h,false)+(h.sunday34?h.sunday34():'')+'<div class="book26">'+items.sort((a,b)=>rank(a)-rank(b)).map(({a,j,done,unlocked,pin})=>{
  let room=roomName26(h,h.velvet36&&a.route&&!done?a.route():a.p),hint=typeof a.hint==='function'?a.hint():a.hint;
  return '<button data-act="visitQuest'+j+'" '+(done?'disabled class="solved26"':pin?'class="aim26"':'')+'>'+stamp26(done?4:pin?2:3)+'<div><strong>'+safe16(a.title)+'</strong><em>'+safe16(room)+(done?' &nbsp; • &nbsp; Solved':pin?' &nbsp; • &nbsp; Tracking':'')+'</em>'+(done?'':'<span>'+safe16(hint)+'</span>')+'</div></button>'
 }).join('')+'</div></article>'
}
function visitAction26(a){
 if(!a.startsWith('visit')){
  if(porchRoute26&&/^(laneGo|laneOff|laneFly|courtHint|courtWalk|courtOff|laneHome)/.test(a))porchRoute26=0;
  return false
 }
 let h=home26,n=Number(a.replace(/\D/g,''));
 if(a.startsWith('visitFind')){
   resume();roadPin18=0;route17=-1;courtPin18='';porchRoute26=porchRoute26===n?0:n;
   if(porchRoute26)toast(residence26(n).name,n>30?'Follow the outside wall to the side door.':n===28?'Climb the side stairs to the brass letter flap on the veranda.':n===25?'Use the mail slot from the teal door’s mat.':'Stand on the red door’s mat to use the mail slot.',5,3.6);
   return true
 }
 if(!h)return true;
 if(a==='visitMap'||a==='visitBook'){openMenu(a==='visitMap'?5:0);return true}
 resume();
 if(a==='visitStreet'){outside26();return true}
 h.roomPin=null;
 if(a.startsWith('visitQuest')){
   if(h.velvet36&&n<6&&!h.tasks[n].available()){n=h.firstUnfinished36();if(n<0)return true;pin26(h,h.tasks[n].id);h.toast(h.tasks[n].title,current26(h).text);return true}
   let t=h.tasks[n];pin26(h,h.pin===t.id?null:t.id);
   if(h.pin){h.toast(t.title,current26(h).text);return true}
 }else{
   pin26(h,null);
   if(a.startsWith('visitRoom')){
    if(n===address26(h,player)){h.toast(h.names[n],'You’re here!');return true}
    h.roomPin=n;h.toast(h.names[n],h.places37?(n===8?'Through the back door':h.labels37[h.places37[n][0]]):n<4?'Downstairs':'Upstairs');return true
   }
 }
 h.toast('Route cleared','Explore at your own pace.');return true
}
function doorMark26(){return '<i class="lotDoor26">'+stamp26(0)+'</i>'}

// No street geometry is reused inside a residence.  The glazing sits in cut-outs,
// trim is built about the opening it belongs to, and both sides of a party wall
// are dressed from the same set of intervals.  Local Y = 0/52 are the floor tops.
// Seven households, each with a different cast. The hobby figures on the
// mantel and in the foyer are the originals that their tiny toys came from.
const cast27={
 racer:['Clockwork trio','clockwork mice','Penny','Bramble','Puck'],
 pilot:['Rotor patrol','mail choppers','Whizz','Dizzy','Scout'],
 train:['Off the rails','little engines','Smoky','Copper','Puffer'],
 clock:['Tick, tick, beetle','brass beetles','Tick','Tock','Chime'],
 bakery:['Fresh off the tray','doughnut racers','Maple','Sugar','Sprinkles'],
 nursery:['The pollen patrol','pollen bees','Fizz','Zig','Buzz'],
 tea:['Owls at teatime','teacup owls','Fern','Oolong','Chai']
};
function critter27(h,g,c,j){
 const ink=0x212545,milk=0xfff2cf,brass=0xe8a340,red=0xea4c4a,role=h.role;
 const o=(x,y,z,w,t,d,C)=>{let a=mesh(g,unit27(12,8),C,x,y,z);a.scale.set(w,t,d);return a};
 const cy=(x,y,z,r,t,k,u=r)=>cyl(g,x,y,z,r,t,k,16,u);
 const box=(...a)=>cube(g,...a);
 function face(y,z,s=.32){
  for(let f of [-1,1]){
   o(f*s,y,z,.109,.154,.082,ink);
   o(f*s-.026,y+.062,z+.065,.034,.04,.03,milk)
  }
 }
 if(role==='pilot'){
  o(0,1.02,.18,.808,.793,1.174,c);o(0,1.14,.655,.754,.594,.761,0x95dce2);
  face(1.13,1.33);o(0,.895,1.328,.124,.078,.106,red);
  cy(0,1.93,0,.113,.53,ink);cy(0,2.19,0,.237,.181,brass);
  box(0,2.14,0,3.42,.066,.25,ink);box(0,1.07,-1.15,.24,.31,1.53,c);
  for(let f of [-1,1]){
   box(1.51*f,2.14,0,.27,.081,.26,milk);
   box(f*.54,.207,0,.18,.146,1.95,ink);
   for(let a of [-1,1])box(f*.54,.48,a*.54,.092,.57,.1,brass)
  }
  box(0,1.31,-1.8,.14,.84,.39,red).rotation.x=-.3;
 }else if(role==='train'){
  box(0,.56,0,1.67,.39,2.7,red);
  box(0,1.17,-.7,1.44,1.18,1.08,c);box(0,1.83,-.7,1.75,.196,1.32,ink);
  for(let a of [-1,1])box(.72*a,1.406,-.69,.071,.5,.65,0xffdc74);
  cy(0,1.04,.48,.65,1.56,c).rotation.x=pi*.5;
  cy(0,1.04,1.31,.593,.168,milk).rotation.x=pi*.5;
  face(1.07,1.406,.224);cy(0,1.79,.82,.26,.69,ink,.18);cy(0,2.127,.82,.336,.135,brass)
 }else if(role==='bakery'){
  box(0,.38,0,1.88,.37,1.76,c);
  ring(g,0,.74,0,.734,.47,0xcf752e).rotation.x=pi*.5;
  ring(g,0,.891,0,.745,.424,c).rotation.x=pi*.5;
  for(let i=0;i<14;i++)box(.79*sin(i*2.245),1.312,.79*cos(i*2.245),.19,.076,.084,[red,milk,0xffd62f,0x3eefe2][i%4]).rotation.y=i;
  face(.9,1.118);o(0,1.46,0,.34,.341,.34,red);cy(0,1.87,0,.043,.34,ink).rotation.z=.55
 }else if(role==='tea'){
  cy(0,.21,0,1.158,.22,milk,.85);cy(0,.7,0,.916,.74,c,.61);
  cy(0,1.068,0,.951,.131,brass);ring(g,.932,.737,0,.322,.102,c);
  o(0,1.468,0,.759,.733,.69,0xb36b44);
  for(let f of [-1,1]){cy(f*.5,2.033,0,.024,.544,0x87402f,.24).rotation.z=-f*.35;o(.313*f,1.624,.5,.321,.35,.202,milk)}
  face(1.64,.692);cy(0,1.405,.712,.167,.22,brass,.018)
 }else{
  const bee=role==='nursery';
  o(0,.833,-.175,.873,.799,1.201,bee?0xfac131:ink);
  if(bee){
   for(let a of [-1,1]){o(0,.86,-.21+a*.48,.878,.78,.215,ink);o(.72*a,1.498,-.355,.428,.79,.18,milk).rotation.z=-a*.8}
  }else for(let f of [-1,1]){
   o(f*.439,1,-.218,.521,.752,1.072,c);
   for(let a of [-1,1])o(f*.714,1.475,-.256+a*.447,.135,.18,.146,brass);
   cy(f*.953,.61,-.22,.36,.12,brass).rotation.z=pi/2
  }
  o(0,1.012,.776,.711,.694,.663,bee?c:0x48405c);face(1.081,1.386,.263);
  for(let f of [-1,1]){cy(f*.377,1.692,.839,.042,.74,ink).rotation.z=-f*.498;o(f*.54,2.012,.839,.14,.14,.14,brass)}
 }
 if(role==='train'||role==='bakery')for(let a of [-1,1])for(let b of [-1,1]){
  cy(a*.837,.362,b*.69,.338,.241,ink).rotation.z=pi/2;cy(a*.967,.362,b*.69,.171,.076,brass).rotation.z=pi/2
 }
}
function familyLamp27(h,z){
 const g=h.g,[,,c,,u]=family26[h.role],gold=0xf1b54b,warm=flat(0xfff2bd),ink=0x383154;
 cyl(g,0,101.44,z,4.2,1.1,c,18);cyl(g,0,91,z,.31,21,gold);
 const N={tea:6,train:5,clock:4,bakery:7,nursery:8}[h.role];
 ring(g,0,79,z,11,.32,gold).rotation.x=pi*.5;
 for(let j=0;j<N;j++){
  let a=tau*j/N,X=11*cos(a),Z=z+11*sin(a),Y=72+2*sin(2*a),C=j%2?c:u;
  rod12(g,[0,89,z],[X,79,Z],.185,gold);cyl(g,X,(Y+79)*.5,Z,.097,79-Y,ink,6);
  let m=group(g,X,Y,Z);m.rotation.y=pi*.5-a;
  if(h.role==='train'){
   cyl(m,0,-1.7,0,1.23,3.48,warm,10);for(let y of [0,-3.42])cyl(m,0,y,0,1.68,.51,C,10);
   for(let k of [-1,1])cube(m,k*1.2,-1.71,0,.204,3.47,.19,gold)
  }else if(h.role==='tea'){
   cyl(m,0,-1.6,0,1.22,3.34,C,16,2.31);ball(m,0,-3.34,0,1.37,warm);ring(m,1.92,-1.76,0,.959,.24,gold)
  }else if(h.role==='nursery'){
   cube(m,0,-2.28,0,3.2,3.2,.24,C).rotation.z=.7854;cube(m,0,-2.28,0,.17,4.52,.31,warm);
   for(let k of [-1,1])cube(m,0,-4.87+k*.54,0,1.21,.42,.21,gold).rotation.z=k*.39
  }else if(h.role==='clock'){
    ring(m,0,-2.53,0,2.31,.46,gold);ball(m,0,-2.53,0,1.27,warm);
    for(let k=0;k<10;k++)cube(m,2.64*cos(k*tau/10),-2.53+2.64*sin(k*tau/10),0,.8,.9,.88,C).rotation.z=k*tau/10
  }else{
   ball(m,0,-1.73,0,1.89,warm);cyl(m,0,-3.62,0,2.03,2.26,C,18,1.263);ball(m,0,.026,0,.577,0xe23945)
  }
 }
 ball(g,0,79,z,3.21,warm);cyl(g,0,81,z,2.77,1.22,c,16)
}
// Personal miniature automata. Returning last edition's clock key still works.
function arrival27(h){
 const role=h.role,g=h.g,ink=0x302c48,brass=0xf0b03b,ivory=0xfff2cf;
 const [title,verb,lost,clue,X,C,F]={
  pilot:['Last airlift','Call the pilot','rotor','We have one chopper grounded. Its spare rotor is upstairs, in the red case past the brass mail tube. Look between the weather tower and the runway.',131,0x295391,0xf55d49],
  train:['The midnight special','Call the train','signal lamp','There’s a lamp missing from the front of the night train. Search the luggage near the left stairs, upstairs.',-61,0x17536c,0xf56241],
  tea:['An owl for two','Wake the owl','porcelain saucer','The owl won’t budge without her saucer. The tea trolley on the left upstairs went as far as the wall.',-131,0xb03b62,0x48bca0],
  clock:['The brass menagerie','Try the crank','escapement','Our clocksmith kept one last part. Listen for a ticking toolbox on the right upstairs, just past the staircase.',62,0x4b4264,0x36a17e],
  bakery:['A rolling breakfast','Turn the display','sugar wheel','We’re one wheel short. Check the cooling tray in the right corridor downstairs, all the way at the end.',131,0xc53a50,0xffac54],
  nursery:['All the way to spring','Visit the queen','pollen bell','She lost her bell following the flowers. Look in the planter at the end of the left corridor downstairs.',-131,0x117c83,0xeca531]
 }[role],Y=role==='nursery'||role==='bakery'?0:52,Z=96;
 h.shade(-33,.02,Z,18,23,.58);
 h.b(-37.2,13,Z,1.76,26,15.91,C);
 for(let f of [-1,1]){
  h.b(-36.16,12.94,Z+7.32*f,.638,25.81,.56,brass,false);
  h.b(-32.65,4.18,Z+5.79*f,7.16,8.36,1.27,ink)
 }
 for(let [y,w,t,d,c] of [[.68,8.63,1.36,15.82,ink],[4.24,7.83,5.8,13.9,C],[7.26,8.69,.64,15.7,brass],[8,8.7,.977,15.97,ink],[25.97,2,.65,16.5,brass]])h.b(w<3?-37:-32.82,y,Z,w,t,d,c);
 for(let i=0;i<9;i++)h.b(-28.862,4,Z+(i-4)*1.35,.21,3.65,.59,ink,false);
 cube(g,-28.47,4,Z,1.02,3.19,4.24,brass);
 cyl(g,-27.81,4,Z,1.14,.877,F,20).rotation.z=pi/2;
 for(let y of [8.57,9.04])cyl(g,-32.18,y,Z,y===8.57?4.57:4.15,.53,y===8.57?C:brass,24);
 let model=new T.Group();critter27(h,model,F,0);
 const mascot=batch(model);h.live.add(mascot);mascot.position.set(-32.18,9.34,Z);mascot.scale.setScalar(2.39);mascot.rotation.y=pi/2;
 h.box(-32.18,11.779,Z,4.93,6.45,4.93);
 for(let i=0;i<5;i++){
  let z=Z+(i-2)*2.71;
  cyl(g,-36.1,21+sin(i*pi/4)*1.67,z,.78,.42,i%2?F:ivory,12).rotation.z=pi/2
 }
 h.tick((dt,t,p)=>{
  mascot.visible=p.z>18&&p.y<49&&abs(p.x)<88;
  if(h.get('hall')){mascot.rotation.y+=dt*1.58;mascot.position.y=9.34+.27*abs(sin(t*3))}
 });
 // A shelf trolley runs parallel to the wall. The keepsake sits on the front lip.
 h.shade(X,Y,8.36,18,10,.53);
 for(let a of [-1,1])for(let d of [-1,1])cyl(g,X+a*4.04,Y+.719,8.38+d*1.55,.72,.41,ink,14).rotation.x=pi/2;
 h.b(X,Y+1.67,8.38,11.64,1.14,4.78,C);
 if(role==='nursery'){
  h.b(X,Y+2.67,8.38,11.35,1.33,4.49,0xc57048);h.b(X,Y+3.37,8.38,10.8,.11,3.98,0x743920);
  for(let i=0;i<5;i++){
   const x=X+(i-2)*2.1,t=3+sin(i*2);
   cyl(g,x,Y+3.31+t/2,8.38,.12,t,0x527930,8);
   for(let k=0;k<5;k++)ball(g,x+.62*cos(k*tau/5),Y+3.26+t+.62*sin(k*tau/5),8.38,.458,ivory);
   ball(g,x,Y+3.26+t,8.01,.467,brass)
  }
 }else if(role==='bakery'||role==='tea'){
  for(let a of [-1,1])for(let d of [-1,1])cyl(g,X+a*5.3,Y+3.84,8.38+d*1.9,.18,3.75,brass,8);
  h.b(X,Y+5.64,8.38,11.65,.54,4.78,F);
  for(let i=-1;i<=1;i++){
   let x=X+i*3.61;cyl(g,x,Y+6.07,8.38,1.61,.3,ivory,16);
   if(role==='tea'){cyl(g,x,Y+7,8.38,1.26,1.56,C,16,.83);ring(g,x+1.16,Y+7,8.38,.54,.126,brass)}
   else ring(g,x,Y+6.68,8.38,.971,.51,i?0xe4913c:0xf29698).rotation.x=pi/2
  }
 }else{
  h.b(X,Y+4.55,8.38,10.18,4.62,4.38,F);
  for(let s of [-1,1])h.b(X+s*3.68,Y+4.57,8.38,.54,4.72,4.51,brass);
  h.b(X,Y+6.91,8.38,2.51,1.66,.68,ink)
 }
 let part=new T.Group();
 if(role==='pilot'){
  for(let a of [0,pi/2])cube(part,0,0,0,3.8,.398,.318,ivory).rotation.z=a+.38;
  ball(part,0,0,0,.53,brass)
 }else if(role==='train'||role==='nursery'){
  cyl(part,0,0,0,.64,1.56,role==='train'?0xffedab:brass,16,1.11);ring(part,0,.97,0,.34,.1,brass)
 }else if(role==='tea')cyl(part,0,0,0,1.26,.26,ivory,20,.96).rotation.x=pi/2;
 else {ring(part,0,0,0,1.05,.314,brass);for(let i=0;i<6;i++)cube(part,1.13*cos(i*pi/3),1.13*sin(i*pi/3),0,.65,.41,.36,ivory).rotation.z=i*pi/3}
 let token=batch(part);h.live.add(token);token.position.set(X,Y+3.29,5.33);
 h.tick((dt,t)=>{token.visible=!h.get('hallKey')&&!h.get('hall');token.position.y=Y+3.29+sin(2.4*t)*.31});
 const key=()=>h.get('hallKey');
 h.task('hall',title,()=>key()?'Fit the '+lost+' at the entrance to the house.':h.get('hallClue')?clue:'Look for the big model beside the front door.',-26,1,Z);
 h.tasks[h.tasks.length-1].route=()=>h.get('hallClue')&&!key()?h.world(X,Y+1,4):h.world(-26,1,Z);
 h.action(-26,1.5,Z,verb,()=>{
   if(key()){h.win('hall',title,585);return}
   h.set('hallClue');h.say(title,clue)
 },5.5,()=>!h.get('hall'));
 h.action(X,Y+1.45,4.71,'Take the '+lost,()=>{h.set('hallKey');h.toast('Found the '+lost,'Take it to the model near the front door')},4.7,()=>!key()&&!h.get('hall'));
 for(let s of (role==='pilot'?[1]:[-1,1]))for(let y of [0,52])h.breakable(117*s,y,8.1,role==='train'?'block':role==='pilot'?'balloon':'gift',y===0?C:F)
}

// Room-by-room construction notes: the first column is the span in the
// main hall, the second is the opening from the cross passage. A dash
// (zero) closes a wall. Single entrances are always reachable from the hall.
const blueprints28={
 pictures:[[0,39],[32,24],[54,25],[46,24],[0,23],[16,0],[31,0],[16,0]],
 racer:  [[16,0],[30,27],[44,0],[40,27],[16,0],[16,0],[16,0],[16,0]],
 pilot:  [[48,49],[54,68],[31,0],[16,0],[40,0],[35,48],[16,0],[34,0]],
 tea:    [[44,58],[53,0],[33,56],[22,0],[40,0],[28,38],[22,0],[22,22]],
 clock:  [[32,52],[44,58],[39,0],[22,0],[22,0],[27,32],[22,22],[36,0]],
 nursery:[[48,0],[54,66],[28,47],[44,47],[29,22],[22,0],[22,0],[34,48]],
 train:  [[29,0],[34,36],[30,36],[46,0],[22,42],[32,42],[22,0],[22,0]],
 bakery: [[33,48],[50,48],[36,0],[40,0],[22,22],[22,0],[32,0],[22,37]]
};
// A cut-paper short. Only the 15-second projection uploads moving frames.
// The lens, stage, audience and screen stay in the same 3D room.
