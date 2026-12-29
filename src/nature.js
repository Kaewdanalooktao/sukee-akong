/* nature.js: ฉากธรรมชาติแนวอนิเมะ พุ่มไม้ฟู หญ้า ทางดิน โขดหิน */
const mix=(a,b,t)=>a.clone().lerp(b,t),FOL=[['#1c6a4c','#4a9f43','#b4dc5a'],['#1f6f5e','#4fa652','#9bd568'],['#2c7042','#78b23e','#dce668']].map(r=>r.map(lin));
let NAT; // พื้นผิวและวัสดุ สร้างครั้งเดียว
const natInit=()=>{if(NAT)return NAT;
  const lf=cv(256,256,x=>{for(let i=0;i<74;i++){const a=rnd(PI*2),r=Math.sqrt(rnd())*90,X=128+Math.cos(a)*r,Y=128+Math.sin(a)*r,g=206+rnd(49)|0;x.save();x.translate(X,Y);x.rotate(a+rnd(-.9,.9));x.fillStyle=`rgb(${g},${g},${g})`;x.beginPath();x.moveTo(-24,0);x.quadraticCurveTo(0,-19,27,0);x.quadraticCurveTo(0,19,-24,0);x.fill();x.restore()}});
  const gr=cv(128,128,x=>{for(let i=0;i<15;i++){const X=rnd(22,106),h=rnd(50,112),d=(X-64)*.45+rnd(-9,9),g=x.createLinearGradient(0,128,0,128-h);g.addColorStop(0,'#8f8f8f');g.addColorStop(1,'#fff');x.fillStyle=g;x.beginPath();x.moveTo(X-4,128);x.quadraticCurveTo(X-2+d*.3,128-h*.6,X+d,128-h);x.quadraticCurveTo(X+4+d*.3,128-h*.6,X+4,128);x.fill()}});
  const m=t=>new THREE.MeshBasicMaterial({map:t,vertexColors:true,alphaTest:.45,side:THREE.DoubleSide}),dep=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:lf,alphaTest:.45});
  return NAT={leaf:m(lf),grass:m(gr),dep}};
class Cards{constructor(){this.p=[];this.c=[];this.u=[]}
  add(o,ux,uy,c0,c1){const q=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]];for(const[s,t]of q){this.p.push(o.x+ux.x*s+uy.x*t,o.y+ux.y*s+uy.y*t,o.z+ux.z*s+uy.z*t);const c=t<0?c0:c1;this.c.push(c.r,c.g,c.b);this.u.push(s*.5+.5,t*.5+.5)}}
  mesh(m){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(this.u,2));return new THREE.Mesh(g,m)}}
const VIEW=new V(0,.62,.78);
const puffLeaf=(F,x,y,z,r,pal,n=26)=>{const P=FOL[pal],k=(t)=>t<.5?mix(P[0],P[1],t*2):mix(P[1],P[2],t*2-1);
  for(let i=0;i<n;i++){const h=1-2*(i+.5)/n,a=i*2.4+x,s=Math.sqrt(1-h*h),d=new V(Math.cos(a)*s,h,Math.sin(a)*s),f=d.clone().multiplyScalar(.55).add(VIEW).normalize(),q=r*rnd(.42,.6),w=rnd(PI*2),X=new V(0,1,0).cross(f).normalize(),Y=f.clone().cross(X),ux=X.clone().multiplyScalar(Math.cos(w)*q).addScaledVector(Y,Math.sin(w)*q),uy=Y.clone().multiplyScalar(Math.cos(w)*q).addScaledVector(X,-Math.sin(w)*q);
    const t=clamp(.42+d.y*.42-d.x*.16+rnd(-.09,.09),0,1);F.add(new V(x+d.x*r*.72,y+d.y*r*.62,z+d.z*r*.72),ux,uy,k(t*.85),k(Math.min(1,t+.1)))}};
const bush=(F,x,z,s,pal)=>{puffLeaf(F,x,.42*s,z,.72*s,pal,20);puffLeaf(F,x+.62*s,.3*s,z+.15*s,.5*s,pal,13);puffLeaf(F,x-.58*s,.32*s,z+.2*s,.52*s,pal,13)};
const tree=(F,b,x,z,s,pal)=>{b.add(G3.stem,'#5a4038',x,1.1*s,z,.17*s,2.3*s,.17*s,0,0,.06).add(G3.stem,'#4a342f',x+.35*s,1.95*s,z,.08*s,1.1*s,.08*s,0,0,-.7).add(G3.stem,'#4a342f',x-.32*s,1.9*s,z,.08*s,1*s,.08*s,0,0,.75);
  for(const[a,y,c,r,n]of[[0,2.9,0,1.15,34],[1,2.35,.15,.82,22],[-.98,2.45,.1,.86,22],[.3,3.65,-.1,.78,20],[-.35,2.2,.55,.62,15]])puffLeaf(F,x+a*s,y*s,z+c*s,r*s,pal,n)};
let RCK;const rock=(b,x,z,s,ry)=>{if(!RCK)RCK=[0,1,2].map(()=>{const g=new THREE.IcosahedronGeometry(1,1),P=g.attributes.position,mp={};for(let i=0;i<P.count;i++){const k=[P.getX(i),P.getY(i),P.getZ(i)].map(v=>v.toFixed(2)).join(),q=mp[k]=mp[k]||rnd(.78,1.14);P.setXYZ(i,P.getX(i)*q,P.getY(i)*q,P.getZ(i)*q)}g.computeVertexNormals();return g});
  b.add(RCK[(x*7+z*3|0)%3&3]||RCK[0],['#8fa3b4','#7d92a6','#9db0bd'][Math.abs(x*5|0)%3],x,.22*s,z,.7*s,.5*s,.55*s,rnd(-.15,.15),ry)};
const slabGeo=(()=>{let g;return()=>g||(g=new THREE.CylinderGeometry(1,1.05,1,6))})();
const pathZ=(x,hd)=>hd+1.75+Math.sin(x*.21)*.45*clamp((Math.abs(x)-6)/6,0,1);
const buildNature=(w,b,W,D)=>{const N=natInit(),hw=W/2,hd=D/2,X0=-40,XW=80,Z0=-hd-26,ZW=D+44;
  // พื้นหญ้าและทางดินวาดเป็นภาพเดียว
  const t=cv(2048,1400,(x,cw,ch)=>{const X=v=>(v-X0)/XW*cw,Z=v=>(v-Z0)/ZW*ch,u=cw/XW;x.fillStyle='#6aa84a';x.fillRect(0,0,cw,ch);
    for(let i=0;i<620;i++){x.globalAlpha=rnd(.08,.24);x.fillStyle=pick(['#4f9148','#86c052','#a9d65c','#3f7f4a','#79b84e']);x.beginPath();x.ellipse(rnd(cw),rnd(ch),rnd(18,110),rnd(10,48),rnd(-.4,.4),0,7);x.fill()}x.globalAlpha=1;
    const strip=(k,col,al)=>{x.globalAlpha=al;x.strokeStyle=col;x.lineCap=x.lineJoin='round';x.lineWidth=k*u;x.beginPath();for(let v=-40;v<=40;v+=.8)x.lineTo(X(v),Z(pathZ(v,hd))+rnd(-3,3));x.stroke();x.beginPath();x.moveTo(X(hw+5),Z(pathZ(hw+5,hd)));x.bezierCurveTo(X(hw+8),Z(hd-3),X(hw+3.6),Z(-hd),X(hw+7),Z(-hd-20));x.stroke()};
    strip(4.4,'#8fae52',.55);strip(3.9,'#c79a62',.8);strip(3.4,'#dcae78',1);strip(2,'#e8c08c',.5);
    for(let i=0;i<900;i++){const v=rnd(-40,40),q=pathZ(v,hd)+rnd(-1.6,1.6);x.globalAlpha=rnd(.15,.4);x.fillStyle=pick(['#b9854f','#f0cf9d','#c99663']);x.beginPath();x.ellipse(X(v),Z(q),rnd(2,14),rnd(1,6),0,0,7);x.fill()}
    x.globalAlpha=.32;x.fillStyle='#1f5a4a';x.beginPath();x.ellipse(X(0),Z(0),(hw+1.6)*u,(hd+1)*ch/ZW,0,0,7);x.fill();x.globalAlpha=1});
  const gd=mesh(new THREE.PlaneGeometry(XW,ZW),new THREE.MeshLambertMaterial({map:t}),false);gd.rotation.x=-PI/2;gd.position.set(X0+XW/2,-.02,Z0+ZW/2);gd.receiveShadow=true;w.add(gd);
  b.add(G3.box,'#9aa7ae',0,-.07,0,W+.7,.12,D+.5);
  let sd=11;const r=(a=1,c)=>{sd=(sd*16807)%2147483647;const v=sd/2147483647;return c==null?v*a:a+v*(c-a)};
  const onPath=(x,z,m=2.2)=>Math.abs(z-pathZ(x,hd))<m||(x>hw+2.2&&x<hw+8&&z<hd&&Math.abs(x-(hw+5.6))<m),inShop=(x,z,m=1.3)=>Math.abs(x)<hw+m&&z>-hd-m&&z<hd+.4;
  for(let i=0;i<34;i++){const x=r(-22,22),z=pathZ(x,hd)+r(-1.3,1.3);b.add(slabGeo(),['#c9bfae','#b7b0a6','#d8cfbd'][i%3],x,.0,z,r(.22,.5),.05,r(.18,.36),0,r(3))}
  const F=new Cards,L=new Cards;
  // แนวป่าด้านหลัง ไล่จากไกลมาใกล้
  for(let i=0;i<17;i++)tree(F,b,-26+i*3.2+r(-.8,.8),-hd-5.5-r(5),r(1.15,1.75),i%3);
  for(let i=0;i<20;i++)bush(F,-24+i*2.5+r(-.5,.5),-hd-2.6-r(1.6),r(1,1.7),(i+1)%3);
  for(const s of[-1,1])for(let i=0;i<5;i++){const x=s*(hw+(s>0?9:3.6)+i*2.7+r(1)),z=hd-1.8-(i%3)*3-r(1.4);if(!onPath(x,z,1.6))tree(F,b,x,z,r(.95,1.35),(i+(s>0))%3)}
  for(let i=0;i<30;i++){const s=i%2?1:-1,x=s*(hw+1.9+r(13)),z=r(-hd-1,hd-1.2);if(!onPath(x,z,2.4))bush(F,x,z,r(.55,1.1),i%3)}
  for(let i=0;i<15;i++){const s=i%2?1:-1,x=s*r(5.2,20),z=hd+r(4.3,7.2);bush(F,x,z,r(.6,1.05),i%3)}
  for(let i=0;i<22;i++){const s=i%2?1:-1,x=s*(hw+1.6+r(14)),z=i%3?r(-hd,hd-1):hd+r(4,6);if(!onPath(x,z,2.2)){rock(b,x,z,r(.6,1.5),r(3));rock(b,x+r(.6,1),z+.25,r(.35,.7),r(3))}}
  const c0=lin('#5b9a48'),c1=lin('#b6df62'),c2=lin('#8fca55');for(let i=0;i<1500;i++){const x=r(-26,26),near=i%3==0,z=near?pathZ(x,hd)+(r()<.5?-1:1)*r(1.85,2.6):r(-hd-3,hd+8);if(inShop(x,z,.5)||!near&&onPath(x,z,2))continue;const h=r(.12,.27),a=r(-.5,.5);L.add(new V(x,h*.95,z),new V(Math.cos(a)*h*1.1,0,Math.sin(a)*h),new V(0,h,-h*.15),c0,i%2?c1:c2)}
  for(let i=0;i<95;i++){const g=i/5|0,x=(g%2?1:-1)*(hw+1.6+(g*3.7%11))+r(-.7,.7),z=-hd+1+(g*2.9%(D+5))+r(-.5,.5);if(onPath(x,z,1.9)||inShop(x,z,.5))continue;const c=['#7fc4ee','#a9b8ff','#fff3f0','#ffd75e'][g%4];b.add(G3.stem,'#4f9148',x,.17,z,.012,.34,.012).add(G3.lo,c,x,.36,z,.06,.05,.06).add(G3.lo,c,x+.05,.29,z,.045)}
  const fm=F.mesh(N.leaf);fm.castShadow=true;fm.customDepthMaterial=N.dep;w.add(fm,L.mesh(N.grass));return t};
