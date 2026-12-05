import * as THREE from 'three';

export function grain() {
  const bytes=new Uint8Array(256*256);
  let seed=731;
  for(let i=0;i<bytes.length;i++){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    bytes[i]=seed>>>24;
  }
  const texture=new THREE.DataTexture(bytes,256,256,THREE.RedFormat);
  texture.magFilter=THREE.LinearFilter;
  texture.minFilter=THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps=true;
  texture.wrapS=texture.wrapT=THREE.RepeatWrapping;
  texture.repeat.set(2,2);
  texture.needsUpdate=true;
  return texture;
}

export function furnish({scene,box,mesh,wood,bronze,paper,edge,gold,glow}) {
  // Deep window reveals and closed Venetian blinds soften the back wall.
  const windowMat=new THREE.MeshBasicMaterial({color:'#a7b3b0'});
  box(wood,[3.58,2.48,.14],[.18,3.24,-6.65]);
  box(windowMat,[3.39,2.28,.03],[.18,3.24,-6.55]);
  for(let i=0;i<22;i++){
    const slat=box(edge,[3.41,.088,.16],[.18,2.15+i*.104,-6.45]);
    slat.rotation.x=-.37;
  }
  for(const x of [-1.15,1.49])box(bronze,[.014,2.3,.018],[x,3.24,-6.34]);
  box(wood,[3.78,.12,.40],[.18,1.98,-6.41]);
  for(const y of [.16,1.23])box(wood,[14,.09,.11],[0,y,-6.76]);
  for(const x of [-5.5,-3,-.5,2,4.5])box(wood,[.06,1.01,.08],[x,.7,-6.72]);

  // Drawer faces, inset pulls, correspondence, and a brass fountain pen.
  for(const x of [-1.02,.70,2.42]){
    box(wood,[1.62,.28,.045],[x,1.09,1.31]);
    box(bronze,[.28,.033,.06],[x,1.1,1.363]);
  }
  for(let i=0;i<7;i++){
    const sheet=box(paper,[.72,.007,.61],[-1.14,1.435+i*.009,-.36]);
    sheet.rotation.y=Math.sin(i*4.33)*.09-.17;
  }
  const pen=new THREE.Group();
  pen.position.set(2.17,1.474,.74);
  pen.rotation.z=Math.PI/2;
  pen.rotation.x=.34;
  scene.add(pen);
  mesh(new THREE.CylinderGeometry(.018,.022,.48,20),edge,0,0,0,pen);
  mesh(new THREE.ConeGeometry(.021,.077,20),gold,0,.275,0,pen);
  mesh(new THREE.CylinderGeometry(.022,.022,.02,20),bronze,0,-.16,0,pen);
  const shade=new THREE.MeshStandardMaterial({color:'#264338',metalness:.48,roughness:.27});
  const glass=mesh(new THREE.SphereGeometry(1,48,24,0,Math.PI*2,0,Math.PI*.56),shade,2.57,2.72,-.46);
  glass.scale.set(.67,.34,.38);
  box(glow,[.92,.009,.34],[2.57,2.665,-.46]);
}

export function finishModels({stages,box,wood,paper,bronze,edge,gold}) {
  for(let col=-1;col<=1;col++){
    const height=.24+Math.abs(col)*.13;
    box(paper,[.43,.025,.44],[col*.53,.14+height/2,-.23],stages[0]);
    for(let w=0;w<4;w++){
      box(edge,[.045,.07,.007],[col*.53-.135+w*.09,.20,-.022],stages[0]);
    }
    box(wood,[.14,.018,.13],[col*.53,.017,.045],stages[0]);
  }
  box(wood,[1.72,.034,.64],[0,.017,.1],stages[1]);
  for(let i=0;i<5;i++)box(paper,[.17,.006,.055],[(i-2)*.32,.038,.35],stages[1]);
  box(bronze,[.12,.12,.12],[0,.08,-.22],stages[2]);
  box(edge,[.61,.04,.28],[0,.025,-.14],stages[2]);
  box(edge,[.64,.023,.22],[0,.018,.21],stages[2]);
  for(let row=0;row<3;row++){
    for(let col=0;col<9;col++)box(gold,[.045,.008,.034],[(col-4)*.062,.034,.15+row*.055],stages[2]);
  }
}
