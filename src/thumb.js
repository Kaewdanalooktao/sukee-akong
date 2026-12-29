const setup=r=>{r.outputEncoding=THREE.sRGBEncoding;r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap};
const thumber=(r,env=envFor(r))=>{ // ถ่ายภาพอาหารจากโมเดลจริง
  const N=256,s=new THREE.Scene(),c=new THREE.PerspectiveCamera(27.6,1,.1,50);s.environment=env;r.setPixelRatio(1);r.setSize(N,N,false);r.setClearColor(0,0);
  const d=new THREE.DirectionalLight(0xfff8f0,1.1);d.position.set(-2.5,5,2.2);d.castShadow=true;d.shadow.mapSize.set(1024,1024);Object.assign(d.shadow.camera,{left:-1.6,right:1.6,top:1.6,bottom:-1.6,near:1,far:10});d.shadow.bias=-.002;d.shadow.normalBias=.02;s.add(d,new THREE.HemisphereLight(0xffffff,0xb99a88,.2));
  return k=>{const m=dishMesh(k),tall=['tea','ice','oliang','kek','red','matcha','shave'].includes(k);m.rotation.y=.35;m.scale.setScalar(M[k]&&M[k][1]=='soup'?.86:1);s.add(m);c.position.set(0,tall?3.9:4.1,tall?5.2:3.05);c.lookAt(0,tall?.62:.3,.02);r.render(s,c);s.remove(m);return r.domElement.toDataURL('image/webp',.9)}};
