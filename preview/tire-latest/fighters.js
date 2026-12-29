/* Real contiguous MakeHuman CC0 mesh, morph targets and authored skin weights.
   CPU skinning is shared by WebGL and the existing software renderer. */
window.TitleBout=(()=>{
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=t=>{t=clamp(t);return t*t*(3-2*t)},Q=()=>new THREE.Quaternion(),Y=V(0,1);
const cache=new Map(),textureCache=new Map();
function decode(s,Type){const b=atob(s),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return new Type(a.buffer)}
function texture(name,ext){
 if(textureCache.has(name))return textureCache.get(name);
 const image=new Image(),map=new THREE.Texture(image),asset={image,map};map.encoding=THREE.sRGBEncoding;map.minFilter=THREE.LinearFilter;map.magFilter=THREE.LinearFilter;map.generateMipmaps=false;
 image.onload=()=>{let c=document.createElement('canvas');c.width=image.width;c.height=image.height;let ctx=c.getContext('2d');ctx.drawImage(image,0,0);asset.data=ctx.getImageData(0,0,c.width,c.height).data;map.needsUpdate=true;window.dispatchEvent(new Event('skinready'))};image.src='assets/humans/'+name+'.'+ext;
 textureCache.set(name,asset);return asset;
}
function getData(id){
 if(cache.has(id))return cache.get(id);
 const a=HUMAN_ASSETS[id]||HUMAN_ASSETS.volkan,d={...a,id,r:Object.fromEntries(Object.entries(a.r).map(([k,v])=>[k,V(...v)]))};
 d.parts=a.parts.map(p=>({...p,pos:Float32Array.from(decode(p.p,Int16Array),x=>x/10000),uv:Float32Array.from(decode(p.uv,Uint16Array),x=>x/65535),joint:decode(p.j,Uint8Array),weight:decode(p.w,Uint8Array),index:decode(p.i,Uint16Array)}));cache.set(id,d);return d;
}
const group=(parent)=>{let g=new THREE.Group();parent.add(g);return g};
function material(color,map,alpha=false){
 const m=new THREE.MeshStandardMaterial({color,map:map||null,roughness:.72,metalness:0,side:THREE.DoubleSide,alphaTest:alpha?.38:0});
 return m;
}
function makeMesh(root,part,data,side){
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(part.pos.slice(),3).setUsage(THREE.DynamicDrawUsage));
 g.setAttribute('uv',new THREE.BufferAttribute(part.uv,2));g.setIndex(new THREE.BufferAttribute(part.index,1));g.computeVertexNormals();
 const kit=part.kind==='short',id=data.id;
 if(kit){const u=g.attributes.uv;for(let i=0;i<u.count;i++){const x=part.pos[3*i],y=part.pos[3*i+1];u.setXY(i,clamp(.5+x*2.6),clamp((y-data.r.hip.y+.26)/.365))}}
 const color={skin:0xb77e5f,short:0x171d27,trim:({volkan:0x931627,taepung:0x101924,guard:0x11243a,iron:0x17171b,viper:0x242124})[id],hair:0x201a18,eyes:0xe4ded6,brows:0x181513,lashes:0x181513}[part.kind];
 const asset=kit?texture(id+'-kit','jpg'):part.kind==='skin'?texture(data.skin,'jpg'):part.kind==='hair'?texture(id==='taepung'?'platinum':data.hair,'png'):part.kind==='eyes'?texture('eyes','jpg'):['brows','lashes'].includes(part.kind)?texture(part.kind,'png'):null;
 const tint=part.kind==='skin'?(({volkan:[.91,.80,.72],iron:[.87,.75,.69],taepung:[1.35,1.34,1.28],guard:[1.07,1.01,.96],viper:[.76,.63,.53]})[id]):part.kind==='hair'&&id==='viper'?[.52,.44,.37]:[1,1,1];const alpha=['hair','brows','lashes'].includes(part.kind);
 const m=new THREE.Mesh(g,material(asset?new THREE.Color(...tint.map(v=>v**2.2)):color,asset?.map,alpha));m.userData.rgb=color;m.frustumCulled=false;if(part.kind==='skin')m.material.roughness=.49;
 if(asset)m.userData.skin={asset,tint,alpha};
 root.add(m);return {part,m};
}
function oval(root,color,x,y,z,a,b,c){let m=new THREE.Mesh(new THREE.SphereGeometry(1,14,10),material(color));m.position.set(x,y,z);m.scale.set(a,b,c);m.userData.rgb=color;root.add(m);return m}
function glove(root,side){
 let g=group(root),c=0x171b21,band=side===1?0xb91d2c:0x1557ae;
 // Cuff overlaps the skin at the wrist. Palm and knuckle shell follow the forearm.
 oval(g,c,.038,0,0,.071,.064,.046);
 oval(g,0x282c33,.075,.01,0,.048,.067,.051);
 oval(g,c,.028,-.038,.038,.043,.035,.027);
 const cuff=new THREE.Mesh(new THREE.CylinderGeometry(.048,.045,.064,18),material(0xebe7e0));cuff.rotation.z=-Math.PI/2;cuff.position.x=-.018;cuff.userData.rgb=0xebe7e0;g.add(cuff);
 const tab=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.025,18),material(band));tab.rotation.z=-Math.PI/2;tab.position.x=.015;tab.userData.rgb=band;g.add(tab);
 return g;
}
function build(parent,cd,side){
 const data=getData(cd.id),root=group(parent);root.scale.setScalar(cd.scale);root.rotation.y=side===1?0:Math.PI;root.position.z=.05;
 const head=group(root),body=group(root),limbs=[{s:-1,key:'L',foot:group(root),hand:glove(root,side)},{s:1,key:'R',foot:group(root),hand:glove(root,side)}];
 const meshes=data.parts.map(p=>makeMesh(root,p,data,side)),matrices=Array.from({length:15},()=>new THREE.Matrix4());
 return {root,head,body,limbs,meshes,matrices,cd,side,data,fused:{dispose(){for(const {m} of meshes){m.geometry.dispose();m.material.dispose()}for(const l of limbs)l.hand.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}})}}};
}
function transform(m,rest,newPos,q){
 m.makeRotationFromQuaternion(q);
 const v=rest.clone().applyQuaternion(q);m.setPosition(newPos.clone().sub(v));
}
function limbRotation(a,b,x,y){return Q().setFromUnitVectors(b.clone().sub(a).normalize(),y.clone().sub(x).normalize())}
function joint(a,b,u,v,pole){
 const axis=b.clone().sub(a),d=clamp(axis.length(),Math.abs(u-v)+.0005,u+v-.0005);axis.normalize();b.copy(a).addScaledVector(axis,d);
 const k=(d*d+u*u-v*v)/(2*d);pole.addScaledVector(axis,-axis.dot(pole)).normalize();
 return a.clone().addScaledVector(axis,k).addScaledVector(pole,Math.sqrt(Math.max(0,u*u-k*k)));
}
function skin(model){
 const M=model.matrices.map(m=>m.elements);
 for(const {part,m} of model.meshes){
  const p=part.pos,g=m.geometry.attributes.position,out=g.array,j=part.joint,w=part.weight;
  for(let vi=0,k=0,l=0;k<p.length;vi++,k+=3,l+=4){
   const x=p[k],y=p[k+1],z=p[k+2];let X=0,Y=0,Z=0,S=0;
   for(let t=l;t<l+4;t++){let a=w[t];if(!a)continue;const n=M[j[t]];S+=a;X+=a*(n[0]*x+n[4]*y+n[8]*z+n[12]);Y+=a*(n[1]*x+n[5]*y+n[9]*z+n[13]);Z+=a*(n[2]*x+n[6]*y+n[10]*z+n[14]);}
   out[k]=X/(S||1);out[k+1]=Y/(S||1);out[k+2]=Z/(S||1);
  }
  g.needsUpdate=true;m.geometry.computeVertexNormals();
 }
}
function pose(m,f,op,t,intro){
 const r=m.data.r,A=m.matrices,side=m.side,cd=m.cd,lead=side===1?-1:1,guardLead=f.stance==='left'?1:-1,beat=Math.sin(t*4.4+side),step=intro>=6&&intro<9,v=clamp((intro-6)/2.25),advance=step?1-ease(v):0;
 const strike=f.attack,amt=clamp(f.extension||0),wind=clamp(f.wind||0),intent=f.weaveActive?Math.sin(Math.PI*clamp(f.weaveProg)):f.rig.currentPose==='duck'?1:0,hurt=clamp(f.recoilAmt||0),ko=f.ko?ease(f.koProg||0):0,roll=f.dodgeHold==='roll'||f.dodge==='roll';
 const dt=clamp(t-(m.lastPoseTime??t),0,.08);m.lastPoseTime=t;
 m.crouch=t===0?0:(m.crouch||0)+(intent-(m.crouch||0))*(1-Math.exp(-dt*19));
 const duck=ease(m.crouch),shift=f.weaveActive?(f.weaveActive==='left'?-1:1)*Math.sin(f.weaveProg*Math.PI*2)*.14:0;
 let x=-.46-advance*.33+.12*amt-.035*wind-.045*hurt-.052*duck,y=r.hip.y-.10+.006*beat-.157*duck-.025*wind-.35*ko;
 const pelvisQ=Q().setFromEuler(new THREE.Euler(0,-lead*.12,0)),torsoQ=Q().setFromEuler(new THREE.Euler(shift+(roll?-.12:0),-side*.34+.065*lead+(strike==='jab'?lead:-lead)*amt*.30,-.088-.19*amt+.09*wind+.16*hurt-.105*duck+.57*ko,'ZXY')).premultiply(pelvisQ);
 // Both ankles remain fixed when fighting; only the lead foot moves during the step-in.
 let feet=[];
 for(const l of m.limbs){
  let key=l.key,front=l.s===lead;
  let ankle=V(front?-.14/cd.scale-advance*.45:-.77-advance*.28,r['ankle'+key].y+.008,front?(-side*.072):l.s*.20);
  if(step&&front)ankle.y+=Math.sin(v*Math.PI)*.28;
  const hipRest=r['hip'+key],delta=hipRest.clone().sub(r.hip).applyQuaternion(pelvisQ),dx=x+delta.x-ankle.x,dz=delta.z+shift*.26-ankle.z;
  const len=r['hip'+key].distanceTo(r['knee'+key])+r['knee'+key].distanceTo(r['ankle'+key]);
  y=Math.min(y,ankle.y-delta.y+Math.sqrt(Math.max(.0001,(len-.008)**2-dx*dx-dz*dz)));feet.push(ankle)
 }
 const hip=V(x,y,shift*.26);
 transform(A[0],r.hip,hip,pelvisQ);transform(A[1],r.hip,hip,torsoQ);
 const neck=r.neck.clone().applyMatrix4(A[1]);
 const oppHeight=(op.stats.scale||1)*1.62/cd.scale;
 // World-facing neck pivot keeps the head attached while looking toward the opponent.
 const tilt=clamp(Math.atan2(oppHeight-neck.y-.09,.80),-.165,.07);
 const headQ=Q().setFromEuler(new THREE.Euler(shift*.28,-side*.155,tilt-.073-.055*duck+ko*.42,'ZXY'));
 transform(A[2],r.neck,neck,headQ);
 m.head.position.copy(r.neck.clone().lerp(r.head,.46).applyMatrix4(A[2]));
 m.body.position.copy(V(r.hip.x,r.hip.y+.22,0).applyMatrix4(A[1]));
 for(let i=0;i<m.limbs.length;i++){
  const l=m.limbs[i],k=l.key,s=l.s,front=s===lead,idx=i===0?3:9;
  const P=r['hip'+k].clone().applyMatrix4(A[0]),K=r['knee'+k],F=r['ankle'+k],ankle=feet[i],knee=joint(P,ankle,r['hip'+k].distanceTo(K),K.distanceTo(F),V(front?1:.64,0,s*(front?.23:.72)));
  transform(A[idx+3],r['hip'+k],P,limbRotation(r['hip'+k],K,P,knee));transform(A[idx+4],K,knee,limbRotation(K,F,knee,ankle));
  const footQ=Q().setFromEuler(new THREE.Euler(0,-s*(front?.09:.26),0));transform(A[idx+5],F,ankle,footQ);l.foot.position.copy(ankle);
  const S=r['shoulder'+k],E=r['elbow'+k],W=r['wrist'+k],shoulder=S.clone().applyMatrix4(A[1]);
  const guarding=s===guardLead,wrist=V(x+(guarding?.35:.26)+duck*.045,y+(guarding?.515:.505)+beat*.005-.016*duck,s*.122+shift*.26);
  // The opponent is the target; move the glove along a joint-limited path.
  if(strike&&guarding===(strike==='jab'||strike==='hook')){
   const dest=V(.35*(op.stats.scale||1)/cd.scale, (strike==='body'?1.08:1.53)*(op.stats.scale||1)/cd.scale,0);
   if(strike==='hook')dest.z=s*.14*Math.sin(amt*Math.PI);
   if(strike==='uppercut')wrist.y-=.24*wind;
   wrist.x-=.09*wind;wrist.lerp(dest,amt);
  }
  if(f.celebrate)wrist.set(x+.02,y+.87,s*.25);
  if(f.ko)wrist.set(x+.20,y+.05,s*.25);
  if(f.parryTimer>0)wrist.set(x+.39,y+.61,s*.08);
  const elbow=joint(shoulder,wrist,S.distanceTo(E),E.distanceTo(W),V(-.18,-1,s*(strike==='hook'?.65:.28)));
  const upperQ=limbRotation(S,E,shoulder,elbow),lowerQ=limbRotation(E,W,elbow,wrist);
  transform(A[idx],S,shoulder,upperQ);transform(A[idx+1],E,elbow,lowerQ);transform(A[idx+2],W,wrist,lowerQ);
  l.hand.position.copy(wrist);l.hand.quaternion.setFromUnitVectors(V(1,0,0),wrist.clone().sub(elbow).normalize());
 }
 skin(m);m.root.updateMatrixWorld(true);
}
return {build,pose};
})();
