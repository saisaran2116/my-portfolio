import * as THREE from 'three';
import { growTrees } from './trees.js';

// A repeatable running-bond texture, projected in world units so the courses meet at the corners.
function handmadeBrick() {
  const tile = document.createElement('canvas');
  tile.width = 768;
  tile.height = 384;
  const ctx = tile.getContext('2d');
  let seed = 429;
  const random = () => ((seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296);
  ctx.fillStyle = '#897d71';
  ctx.fillRect(0, 0, tile.width, tile.height);
  for (let row = 0; row < 12; row++) {
    for (let col = -1; col < 6; col++) {
      const x = col * 128 + (row % 2) * 64;
      const y = row * 32;
      const v = Math.floor(random() * 21);
      ctx.fillStyle = 'rgb(' + [144 + v, 104 + v, 83 + v].join(',') + ')';
      ctx.fillRect(x + 1, y + 1, 125, 29);
      ctx.fillStyle = 'rgba(55,38,23,.32)';
      ctx.fillRect(x + 1, y + 28, 125, 2);
      ctx.fillStyle = 'rgba(247,220,178,.22)';
      ctx.fillRect(x + 1, y + 1, 125, 1);
    }
  }
  const pixels = ctx.getImageData(0, 0, tile.width, tile.height);
  for (let i = 0; i < pixels.data.length; i += 4) {
    const variation = (random() - .5) * 21;
    for (let c = 0; c < 3; c++) pixels.data[i + c] += variation;
  }
  ctx.putImageData(pixels, 0, 0);
  const map = new THREE.CanvasTexture(tile);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(1, 2);
  map.anisotropy = 4;
  const material = new THREE.MeshStandardMaterial({ map, bumpMap: map, bumpScale: .018, roughness: .95 });
  material.userData = { architectural: true, wallFinish: true };
  return material;
}

function grasses(parent) {
  const blades = [];
  const colors = [];
  const base = new THREE.Color();
  let seed = 715;
  const random = () => ((seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296);
  function vertex(x,y,z,light) {
    blades.push(x,y,z);
    colors.push(base.r*light,base.g*light,base.b*light);
  }
  for (const side of [-1, 1]) {
    for (let tuft = 0; tuft < 95; tuft++) {
      const x = side * (2.6 + random() * 4.1);
      const z = 7.1 + random() * 5.1;
      const size = .2 + random() * .32;
      for (let i = 0; i < 26; i++) {
        const angle = random() * Math.PI * 2;
        const dx = Math.cos(angle), dz = Math.sin(angle);
        const spread = size * (.3 + .7 * random());
        const h = size * (.7 + .7 * random());
        const w = .012 + .014 * random();
        const bx = x + dx * random() * .10, bz = z + dz * random() * .10;
        base.setHSL(.17 + random()*.06, .22 + random()*.12, .25 + random()*.18, THREE.SRGBColorSpace);
        const mx = bx + spread * dx * .38, mz = bz + spread * dz * .38;
        vertex(bx-dz*w,.13,bz+dx*w,.55); vertex(bx+dz*w,.13,bz-dx*w,.55); vertex(mx-dz*w,.13+h*.8,mz+dx*w,.85);
        vertex(bx+dz*w,.13,bz-dx*w,.55); vertex(mx+dz*w*.6,.13+h*.8,mz-dx*w*.6,.85); vertex(mx-dz*w,.13+h*.8,mz+dx*w,.85);
        vertex(mx-dz*w,.13+h*.8,mz+dx*w,.85); vertex(mx+dz*w*.6,.13+h*.8,mz-dx*w*.6,.85); vertex(bx+spread*dx,.13+h,bz+spread*dz,1.2);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(blades, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.computeVertexNormals();
  const planting = new THREE.Mesh(geometry,new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}));
  planting.receiveShadow = true;
  parent.add(planting);
}

export function buildCourtyard(foyer, { box, mesh, material, bronze, wood, limestone, wallFinish }) {
  const brick = handmadeBrick();
  const frame = material('#283730', .45);
  frame.userData.architectural = true;
  frame.metalness = .43;
  const glass = new THREE.MeshPhysicalMaterial({
    color: '#9baea2', metalness: .25, roughness: .12, clearcoat: 1,
    transparent: true, opacity: .19, depthWrite: false, side: THREE.DoubleSide
  });
  function pane(parent, width, height, x, y, z) {
    const sheet = mesh(new THREE.PlaneGeometry(width,height),glass,x,y,z,parent);
    sheet.castShadow = false;
    return sheet;
  }
  for (const side of [-1,1]) {
    box(brick,[1.34,5.15,.58],[side*2.23,2.575,4.99],foyer);
    box(brick,[4.4,7.05,.6],[side*8.51,3.525,5],foyer);
    box(brick,[3.42,.96,.57],[side*4.60,.48,5],foyer);
    box(limestone,[3.56,.085,.85],[side*4.60,1.002,5.05],foyer);
    pane(foyer,3.42,4.10,side*4.60,3.065,4.99);
    for (const edge of [2.94,4.60,6.26]) box(frame,[.062,4.12,.18],[side*edge,3.08,5.03],foyer);
    for (const height of [1.05,4.02,5.10]) box(frame,[3.40,.061,.18],[side*4.60,height,5.03],foyer);
    // A continuous limestone ledge supports the vases and the stems once picked.
    box(limestone,[3.39,.12,1.1],[side*4.56,1.038,5.47],foyer);
    box(frame,[.115,5.17,.18],[side*1.54,2.585,5.04],foyer);
    box(brick,[.4,2.0,5.4],[side*7.24,1,7.65],foyer);
  }
  box(brick,[19,1.91,.6],[0,6.10,5],foyer);
  box(limestone,[14.2,.18,.83],[0,7.09,5.08],foyer);
  for(const x of [-6.86,6.86]){
    box(limestone,[.17,6.92,.17],[x,3.51,5.35],foyer);
    box(wood,[.24,.20,.24],[x,.21,5.35],foyer);
  }
  box(frame,[13.0,.18,1.29],[0,5.14,5.29],foyer);
  box(wood,[12.88,.065,1.15],[0,5.027,5.30],foyer);
  // Deep eaves shade the glazing; the narrow reveals remain visible from an oblique view.
  for (const side of [-1,1]) {
    for (const z of [5.39,5.60,5.81]) box(frame,[3.40,.014,.019],[side*4.6,4.993,z],foyer);
  }
  // Timber sunbreakers stand off the glazing; the bevels catch the low courtyard sun.
  const louvers = new THREE.InstancedMesh(new THREE.BoxGeometry(3.29,.045,.20),wood,16);
  const pose = new THREE.Object3D();
  for(let i=0;i<16;i++){
    pose.position.set(i<8?-4.6:4.6,4.88-(i%8)*.12,5.20);
    pose.rotation.x=-.29;
    pose.updateMatrix();
    louvers.setMatrixAt(i,pose.matrix);
  }
  louvers.castShadow=louvers.receiveShadow=true;
  foyer.add(louvers);
  // A garden bench sits along the walk, clear of the entrance and flowering ledges.
  const bench=new THREE.Group();
  bench.position.set(-3.49,.13,8.45);bench.rotation.y=.16;foyer.add(bench);
  for(const x of [-.90,.90]){
    box(frame,[.085,.61,.66],[x,.315,0],bench);
    box(limestone,[.28,.06,.73],[x,.026,0],bench);
  }
  for(let i=0;i<5;i++)box(wood,[2.24,.095,.142],[0,.64,(i-2)*.16],bench);
  pane(foyer,3.01,1.03,0,4.55,4.99);
  for (const x of [-.51,.51]) box(frame,[.041,1.03,.13],[x,4.55,5.02],foyer);
  box(frame,[3.13,.09,.17],[0,4.018,5.04],foyer);

  const doorHinge = new THREE.Group();
  doorHinge.position.set(-1.49,0,5.04);
  foyer.add(doorHinge);
  const door = pane(doorHinge,2.98,3.98,1.49,1.99,0);
  for (const x of [.055,2.925]) box(frame,[.11,3.98,.135],[x,1.99,0],doorHinge);
  for (const [y,h] of [[.095,.19],[.71,.07],[3.921,.115]]) box(frame,[2.98,h,.135],[1.49,y,0],doorHinge);
  box(wood,[2.77,.55,.07],[1.49,.418,0],doorHinge);
  const paint=material('#274a40',.57);
  box(paint,[2.78,1.80,.12],[1.49,.98,.005],doorHinge);
  for(const x of [.79,2.19]){
    box(frame,[1.19,1.42,.035],[x,.99,.077],doorHinge);
    box(paint,[1.09,1.32,.042],[x,.99,.092],doorHinge);
  }
  box(wood,[2.84,.11,.16],[1.49,1.90,0],doorHinge);
  for(const x of [.78,1.49,2.20])box(frame,[.037,1.98,.085],[x,2.91,0],doorHinge);
  for (const y of [1.31,2.05]) box(bronze,[.060,.061,.17],[2.70,y,.11],doorHinge);
  mesh(new THREE.CylinderGeometry(.035,.035,.85,24),bronze,2.70,1.68,.20,doorHinge);

  const soil = material('#484637', 1);
  const stone = limestone.clone();
  stone.color.set('#dedbd0');
  stone.map = wallFinish.map;
  stone.normalMap = wallFinish.normalMap;
  stone.normalScale.set(.26,.26);
  box(soil,[25,.10,20],[0,.012,13.2],foyer);
  box(stone,[14.04,.11,1.32],[0,.09,5.82],foyer);
  for(let row=0;row<9;row++){
    const z=6.99+row*1.08;
    const seam=row%2?.51:-.47;
    for(const [left,right] of [[-2.40,seam],[seam,2.40]]) {
      box(stone,[right-left-.025,.105,1.055],[(left+right)/2,.083,z],foyer);
    }
  }
  for (const side of [-1,1]) box(frame,[.028,.12,10.1],[side*2.43,.08,11.45],foyer);
  // From the reverse side of the glass the path ends at a low garden wall and a timber gate.
  const gardenEnd=new THREE.Group();
  foyer.add(gardenEnd);
  for (const side of [-1,1]) {
    box(brick,[8,2.39,.40],[side*5.00,1.195,17.15],gardenEnd);
    box(stone,[8.06,.09,.46],[side*5.00,2.44,17.15],gardenEnd);
    box(brick,[.4,2.00,6.90],[side*7.24,1,13.8],foyer);
  }
  box(wood,[2,2.37,.10],[0,1.185,17.14],gardenEnd);
  const breeze= growTrees(foyer, [
    {x:-5.3,z:7.9,height:1.78,lean:.13}, {x:5.74,z:7.33,height:1.57,lean:-.24},
    {x:5.27,z:10.1,height:1.39,lean:.33}, {x:-6.65,z:10.35,height:1.53,lean:-.13},
    {x:-3.82,z:17.9,height:2.43,lean:.15}, {x:3.70,z:18.4,height:2.55,lean:.23}
  ]);
  grasses(foyer);
  return { door, doorHinge, gardenEnd, breeze };
}
