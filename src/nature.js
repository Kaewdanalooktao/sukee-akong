/* nature.js: ต้นไม้และพุ่มไม้ฟูแนวอนิเมะ */
const mix=(a,b,t)=>a.clone().lerp(b,t),FOL=[['#1c6a4c','#4a9f43','#b4dc5a'],['#1f6f5e','#4fa652','#9bd568'],['#2c7042','#78b23e','#dce668'],['#c2466e','#f48bab','#ffdbe6']].map(r=>r.map(lin));
let NAT; // พื้นผิวและวัสดุ สร้างครั้งเดียว
const natInit=()=>{if(NAT)return NAT;
  const lf=cv(256,256,x=>{for(let i=0;i<74;i++){const a=rnd(PI*2),r=Math.sqrt(rnd())*90,X=128+Math.cos(a)*r,Y=128+Math.sin(a)*r,g=206+rnd(49)|0;x.save();x.translate(X,Y);x.rotate(a+rnd(-.9,.9));x.fillStyle=`rgb(${g},${g},${g})`;x.beginPath();x.moveTo(-24,0);x.quadraticCurveTo(0,-19,27,0);x.quadraticCurveTo(0,19,-24,0);x.fill();x.restore()}});
  const m=t=>new THREE.MeshBasicMaterial({map:t,vertexColors:true,alphaTest:.45,side:THREE.DoubleSide}),dep=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:lf,alphaTest:.45});
  return NAT={leaf:m(lf),dep}};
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
