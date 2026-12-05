import * as THREE from 'three';

// Furniture footprints include clearance for the visitor and open desk drawers.
const furniture = [
  [-2.48, 3.88, -1.57, 2.17], // Writing desk
  [-.77, .93, 1.52, 3.28], // Reclining desk chair
  [-6.02, -3.52, -4.80, -2.26], // Reading chair
  [-3.98, -2.64, -4.37, -3.01], // Reading table
  [-2.82, -1.62, -4.88, -3.68], // Telescope
  [4.78, 6.81, -4.24, -1.34], // Coffee cabinet
  [4.98, 6.30, -1.14, .18], // Plant beside the coffee bar
  [-6.62, -5.28, 2.03, 3.37], // Plant by the entry
  [5.70, 6.90, 2.25, 6.54], // Console
  [2.80, 6.90, -6.80, -5.54], // Library shelves
  [-4.38, 2.39, -6.80, -5.28], // Window bench
].map(([left,right,back,front])=>new THREE.Box3(
  new THREE.Vector3(left,-1,back),new THREE.Vector3(right,1,front),
));

export function canStand(x,z){
  return Math.abs(x)<=6.56 && z>=-6.52 && z<=8.24 &&
    !furniture.some(({min,max})=>x>=min.x && x<=max.x && z>=min.z && z<=max.z);
}

// Route a visitor who has left the guided stops back around the furniture.
export function walkRoute(from,to){
  const nodes=[from,to,...furniture.flatMap(({min,max})=>
    [min.x-.08,max.x+.08].flatMap(x=>[min.z-.08,max.z+.08].map(z=>
      new THREE.Vector3(x,from.y,z),
    )),
  ).filter(({x,z})=>canStand(x,z))];
  const costs=nodes.map(()=>Infinity);
  const previous=nodes.map(()=>-1);
  const visited=new Set();
  const ray=new THREE.Ray(), hit=new THREE.Vector3();
  costs[0]=0;
  while(visited.size<nodes.length){
    const index=costs.reduce((best,cost,i)=>
      !visited.has(i) && cost<(costs[best]??Infinity)?i:best,-1,
    );
    if(index<0)return null;
    if(index===1){
      const path=[];
      for(let i=1;i>=0;i=previous[i])path.unshift(nodes[i]);
      return path;
    }
    visited.add(index);
    ray.origin.set(nodes[index].x,0,nodes[index].z);
    nodes.forEach((node,i)=>{
      if(visited.has(i))return;
      ray.direction.set(node.x-ray.origin.x,0,node.z-ray.origin.z);
      const distance=ray.direction.length();
      if(costs[index]+distance>=costs[i])return;
      ray.direction.normalize();
      if(distance && furniture.some(box=>ray.intersectBox(box,hit) &&
        ray.origin.distanceToSquared(hit)<distance*distance))return;
      costs[i]=costs[index]+distance;
      previous[i]=index;
    });
  }
  return null;
}
