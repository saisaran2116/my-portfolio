import * as THREE from 'three';
import { walkRoute } from './room-navigation.js';

// The junctions stay in the aisles. Each exhibit branches off that path.
const places={
  entrance:{point:[0,2.94,6.58],look:[.35,1.86,-2.3]},
  hall:{point:[.45,2.83,4.19]},
  left:{point:[-3.24,2.83,4.19]},
  right:{point:[4.22,2.83,4.19]},
  book:{point:[.64,2.69,3.50],look:[.61,1.55,.42]},
  desk:{point:[3.26,2.62,2.20],look:[.74,1.82,-.45]},
  window:{point:[-3.39,2.76,-1.66],look:[-1.20,3.41,-6.8]},
  library:{point:[4.34,2.78,-3.32],look:[4.91,3.12,-6.25]},
};
const routes={
  entrance:['entrance','hall'],
  book:['book','hall'],
  desk:['desk','right','hall'],
  window:['window','left','hall'],
  library:['library','right','hall'],
};

export function createStudioTour() {
  let current='entrance', active=null;
  const point=new THREE.Vector3(), direction=new THREE.Vector3();
  return {
    get moving(){return !!active;},
    get stop(){return current;},
    leaveStop(){current=null;},
    reset(){current='entrance';active=null;},
    go(next,camera,finish){
      if(active || !routes[next])return false;
      if(current===next){finish?.();return true;}
      const end=point.fromArray(places[next].point);
      let path;
      if(current){
        const from=routes[current],to=routes[next];
        const common=from.find(name=>to.includes(name));
        const via=[...from.slice(1,from.indexOf(common)+1),...to.slice(0,to.indexOf(common)).reverse()];
        path=new THREE.CatmullRomCurve3([camera.position.clone(),...via.map(id=>
          new THREE.Vector3().fromArray(places[id].point))],false,'catmullrom',.13);
      }else{
        const points=walkRoute(camera.position,end);
        if(!points)return false;
        path=new THREE.CurvePath();
        for(let i=1;i<points.length;i++)path.add(new THREE.LineCurve3(points[i-1],points[i]));
      }
      direction.fromArray(places[next].look).sub(end).normalize();
      const start= camera.getWorldDirection(new THREE.Vector3());
      const yaw=Math.atan2(-start.x,-start.z);
      const endYaw=Math.atan2(-direction.x,-direction.z);
      active={next,path,finish,started:performance.now(),duration:Math.max(650,path.getLength()*310),
        yaw,turn:Math.atan2(Math.sin(endYaw-yaw),Math.cos(endYaw-yaw)),
        pitch:Math.asin(start.y),endPitch:Math.asin(direction.y)};
      return true;
    },
    update(now,reduced,position,look){
      const move=active;
      if(!move)return;
      const progress=reduced?1:THREE.MathUtils.clamp((now-move.started)/move.duration,0,1);
      const t=THREE.MathUtils.smoothstep(progress,0,1);
      move.path.getPointAt(t,position);
      if(!reduced)position.y+=Math.sin(t*move.path.getLength()*7)*.029*Math.sin(Math.PI*progress);
      const yaw=move.yaw+move.turn*t;
      const pitch=THREE.MathUtils.lerp(move.pitch,move.endPitch,t);
      look.set(position.x-Math.cos(pitch)*Math.sin(yaw),position.y+Math.sin(pitch),
        position.z-Math.cos(pitch)*Math.cos(yaw));
      if(progress===1){
        current=move.next;active=null;
        return {yaw,pitch,finish:move.finish};
      }
    },
  };
}
