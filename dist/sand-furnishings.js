import * as THREE from 'three';
import { GLTFLoader } from './vendor/loaders/GLTFLoader.js';

// Positions mark the centre of the support surface, with heights in scene units.
const layout = [
  ['chair',     [.08, .018, 2.32], 1.88, -.22],
  ['telescope', [-2.22, 0, -4.28], 1.82, .66],
  ['espresso',  [5.83, 1.52, -2.76], 1.04, 1.85],
  ['camera',    [-1.82, 1.395, .94], .32, -.36],
  ['metronome', [6.43, 4.048, -6.15], .69, -.14],
  ['keepsake',  [6.36, 1.30, 4.43], .37, -1.38],
];

function fitChairFinish(mesh, fabric, walnut){
  const {geometry,material}=mesh;
  const kind=material.name.split(' ')[0].toLowerCase();
  const isTimber=walnut && /^(chair_pedestal_body|seat_undertray)/.test(mesh.name);
  if(kind==='fabric'){
    material.color.set('#78856b');
    material.roughness=.91;
    material.bumpMap=fabric;
    material.bumpScale=.008;
  }else if(isTimber){
    mesh.material=walnut;
  }else if(kind==='steel'){
    material.color.set('#7b6650');
    material.metalness=.68;
    material.roughness=.41;
  }else{
    material.color.set('#38322b');
    material.roughness=.67;
  }
  if((kind==='fabric' || isTimber) && !geometry.hasAttribute('uv')){
    // The Articraft export supplies positions and normals in millimetres.
    const {position,normal}=geometry.attributes;
    const uv=new Float32Array(position.count*2);
    for(let i=0;i<position.count;i++){
      const side=Math.abs(normal.getX(i))>.69;
      const top=Math.abs(normal.getY(i))>.71;
      uv[i*2]=(side?position.getZ(i):position.getX(i))*.003;
      uv[i*2+1]=(top?position.getZ(i):position.getY(i))*.003;
    }
    geometry.setAttribute('uv',new THREE.BufferAttribute(uv,2));
  }
}

export function furnishStudio(scene, targets, refreshShadow, fabric, walnut) {
  const loader = new GLTFLoader();
  const moving = [];
  for (const [name, position, height, rotation] of layout) {
    loader.load('./assets/sand-' + name + '.glb', ({scene: root}) => {
      const bounds = new THREE.Box3().setFromObject(root);
      const centre = bounds.getCenter(new THREE.Vector3());
      const pivot = new THREE.Group();
      pivot.position.fromArray(position);
      pivot.rotation.y = rotation;
      pivot.scale.setScalar(height / (bounds.max.y - bounds.min.y));
      root.position.sub(new THREE.Vector3(centre.x, bounds.min.y, centre.z));
      pivot.add(root);
      scene.add(pivot);
      const state = {open: false, progress: 0, beat: 0, ticking: name==='metronome', joints: []};
      const toggle = () => { state.open = !state.open; };
      root.traverse(node => {
        if (node.isMesh) {
          node.castShadow = node.receiveShadow = true;
          node.userData.toggle = toggle;
          targets.push(node);
          if(name==='chair')fitChairFinish(node,fabric,walnut);
          else if (/fabric/i.test(node.material.name)) {
            node.material.bumpMap = fabric;
            node.material.bumpScale = .001;
            node.material.roughness = .92;
          }
        }
        const joint = node.userData.s3d_joint;
        if (!joint || !['prismatic','revolute'].includes(joint.type)) return;
        const axis = new THREE.Vector3().fromArray(joint.axis).normalize();
        const start = joint.value || 0;
        const limit = Math.abs(joint.upper-start) >= Math.abs(joint.lower-start) ? joint.upper : joint.lower;
        node.updateWorldMatrix(true, false);
        const unit = node.parent.getWorldScale(new THREE.Vector3()).x / pivot.scale.x;
        state.joints.push({node, axis, rotation:node.quaternion.clone(), origin:node.position.clone(),
          pendulum:joint.name==='pendulum_pivot', angle:joint.type === 'revolute', range:(limit-start) / (joint.type === 'prismatic' ? unit : 1)});
      });
      moving.push(state);
      refreshShadow();
    }, undefined, error => console.error('Could not furnish studio with ' + name, error));
  }
  const delta = new THREE.Quaternion();
  return (dt, reduced) => {
    for (const state of moving) {
      const target = Number(state.open);
      if (target === state.progress && !(state.ticking && state.open && !reduced)) continue;
      const step = dt / .85;
      state.progress = reduced ? target : THREE.MathUtils.clamp(state.progress + (target ? step : -step), 0, 1);
      const eased = THREE.MathUtils.smootherstep(state.progress, 0, 1);
      state.beat = state.progress>0 ? state.beat + dt*2*Math.PI : 0;
      for (const joint of state.joints) {
        const extent=joint.pendulum && !reduced ? eased*Math.sin(state.beat) : eased;
        if (joint.angle) joint.node.quaternion.copy(joint.rotation).multiply(delta.setFromAxisAngle(joint.axis, extent * joint.range));
        else joint.node.position.copy(joint.origin).addScaledVector(joint.axis.clone().applyQuaternion(joint.rotation), extent * joint.range);
      }
      refreshShadow();
    }
  };
}
