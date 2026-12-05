import * as THREE from 'three';
import {RoundedBoxGeometry} from './vendor/RoundedBoxGeometry.js';

// Dimensions are in the room's world units. The seat faces diagonally into the study.
export function readingNook({scene,mesh,box,wood,bronze,paper,leather,linen}){
  const seat=new THREE.Group();
  seat.position.set(-4.72,0,-3.48);
  seat.rotation.y=.48;
  scene.add(seat);
  const fabric=linen.clone();
  fabric.color.set('#a95944');
  fabric.bumpScale=.012;
  const cushion=(width,height,depth,radius,x,y,z,surface=fabric)=>
    mesh(new RoundedBoxGeometry(width,height,depth,4,radius),surface,x,y,z,seat);
  for(const x of [-.73,.73])for(const z of [-.58,.59]){
    const leg=mesh(new THREE.CylinderGeometry(.083,.054,.51,16),wood,x,.26,z,seat);
    leg.rotation.z=-Math.sign(x)*.09;
    leg.rotation.x=Math.sign(z)*.08;
  }
  cushion(1.86,.24,1.68,.10,0,.5,0,wood);
  cushion(1.63,.31,1.46,.14,0,.73,.06);
  const back=cushion(1.73,1.23,.36,.16,0,1.21,-.64);
  back.rotation.x=-.16;
  for(const x of [-.9,.9]){
    cushion(.25,.69,1.58,.12,x,.89,-.015);
    const rail=cushion(.29,.09,1.63,.04,x,1.24,-.015,wood);
    rail.rotation.x=.04;
  }
  const pillow=cushion(.94,.66,.28,.13,.12,1.08,-.35,linen);
  pillow.rotation.set(-.22,.09,-.12);
  for(const x of [-.43,0,.43]){
    const seam=cushion(.027,.86,.032,.012,x,1.36,-.443);
    seam.rotation.x=back.rotation.x;
  }

  const tableX=-3.30,tableZ=-3.69;
  mesh(new THREE.CylinderGeometry(.44,.44,.08,48),wood,tableX,.82,tableZ);
  mesh(new THREE.CylinderGeometry(.05,.085,.74,24),bronze,tableX,.42,tableZ);
  mesh(new THREE.CylinderGeometry(.29,.35,.065,32),bronze,tableX,.045,tableZ);
  const novel=new THREE.Group();
  novel.position.set(tableX,.88,tableZ); novel.rotation.y=-.35; scene.add(novel);
  box(leather,[.52,.024,.34],[0,0,0],novel);
  box(paper,[.50,.06,.32],[0,.04,0],novel);
  box(leather,[.52,.018,.34],[0,.08,0],novel);

  const x=-5.97,z=-4.08;
  mesh(new THREE.CylinderGeometry(.28,.35,.08,40),bronze,x,.05,z);
  mesh(new THREE.CylinderGeometry(.028,.04,2.57,24),bronze,x,1.37,z);
  const geometry=new THREE.CylinderGeometry(.30,.47,.64,128,1,true);
  const p=geometry.attributes.position;
  for(let i=0;i<p.count;i++){
    const angle=Math.atan2(p.getX(i),p.getZ(i));
    const fold=1+.034*Math.cos(angle*32);
    p.setXYZ(i,p.getX(i)*fold,p.getY(i),p.getZ(i)*fold);
  }
  geometry.computeVertexNormals();
  const silk=linen.clone();
  silk.color.set('#ebd3a9');silk.emissive.set('#d58f45');
  const shade=mesh(geometry,silk,x,2.81,z);
  for(const [y,r] of [[2.49,.47],[3.13,.30]]){
    const trim=mesh(new THREE.TorusGeometry(r,.009,8,64),bronze,x,y,z);
    trim.rotation.x=Math.PI/2;
  }
  const light=new THREE.PointLight('#ffd2a2',5,5);
  light.position.set(x,2.48,z);scene.add(light);
  let lit=true;
  shade.userData.toggle=()=>{lit=!lit;};
  return {shade,update(dt){
    light.intensity=THREE.MathUtils.damp(light.intensity,lit?5:0,12,dt);
    silk.emissiveIntensity=light.intensity*.10;
  }};
}
