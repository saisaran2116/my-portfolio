import * as THREE from 'three';

// Share geometry across the grove, including the smallest terminal twigs.
export function growTrees(scene, trees) {
  let seed = 1841;
  function random() {
    seed = (Math.imul(seed,1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const branches=[], leaves=[], colors=[];
  const transform=new THREE.Object3D();
  const up=new THREE.Vector3(0,1,0);
  function grow(start, direction, length, radius, depth){
    const end=start.clone().addScaledVector(direction,length);
    transform.position.copy(start).lerp(end,.5);
    transform.quaternion.setFromUnitVectors(up,direction);
    transform.scale.set(radius,length,radius);
    transform.updateMatrix();
    branches.push(transform.matrix.clone());
    if(depth<=2){
      const count=depth===0?31:11;
      for(let i=0;i<count;i++){
        transform.position.copy(start).lerp(end,random());
        transform.position.x+=(random()-.5)*.48;
        transform.position.z+=(random()-.5)*.48;
        transform.position.y+=(random()-.5)*.32;
        transform.rotation.set(random()*2.6,random()*6.28,random()*6.28);
        const size=.065+random()*.077;
        transform.scale.set(size,size*(1.7+random()*.5),size);
        transform.updateMatrix();leaves.push(transform.matrix.clone());
        colors.push(new THREE.Color().setHSL(.18+random()*.074,.19+random()*.23,.22+random()*.20,THREE.SRGBColorSpace));
      }
    }
    if(!depth)return;
    const offset=random()*Math.PI*2;
    for(let child=0;child<3;child++){
      const a=offset+child*2.094+random()*.55;
      const spread=.53+random()*.55;
      const next=direction.clone().multiplyScalar(.82).add(new THREE.Vector3(Math.cos(a)*spread,random()*.36-.14,Math.sin(a)*spread)).normalize();
      grow(start.clone().lerp(end,.58+random()*.42),next,length*(.58+.17*random()),radius*.55,depth-1);
    }
  }
  for(const {x,z,height,lean} of trees){
    grow(new THREE.Vector3(x,.14,z),new THREE.Vector3(lean,1,.08).normalize(),height,.105,4);
  }
  // The central rib folds each blade into two faces that catch the sky differently.
  const leafGeometry=new THREE.BufferGeometry();
  leafGeometry.setAttribute('position',new THREE.Float32BufferAttribute([
    0,-.52,0, -.21,-.04,.014, 0,.03,.085, .21,-.04,.014, 0,.62,-.018
  ],3));
  leafGeometry.setIndex([0,2,1, 0,3,2, 1,2,4, 2,3,4]);
  leafGeometry.computeVertexNormals();
  const breeze={value:0};
  const leafMaterial=new THREE.MeshLambertMaterial({side:THREE.DoubleSide});
  leafMaterial.onBeforeCompile=shader=>{
    shader.uniforms.gardenTime=breeze;
    shader.vertexShader='uniform float gardenTime;\n'+shader.vertexShader;
    shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>', `
      #include <begin_vertex>
      float wind = sin(gardenTime * 1.5 + instanceMatrix[3].x * 1.9 + instanceMatrix[3].z * .8);
      transformed.z += .11 * wind * (position.y + .52);
    `);
  };
  const foliage=new THREE.InstancedMesh(leafGeometry,leafMaterial,leaves.length);
  leaves.forEach((matrix,i)=>{foliage.setMatrixAt(i,matrix);foliage.setColorAt(i,colors[i]);});
  const limbs=new THREE.InstancedMesh(new THREE.CylinderGeometry(.62,1,1,7),new THREE.MeshStandardMaterial({color:'#584b3e',roughness:.97}),branches.length);
  branches.forEach((matrix,i)=>limbs.setMatrixAt(i,matrix));
  limbs.castShadow=foliage.castShadow=true;
  limbs.receiveShadow=foliage.receiveShadow=true;
  scene.add(limbs,foliage);
  return breeze;
}
