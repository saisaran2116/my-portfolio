import {cp,mkdir} from 'node:fs/promises';
const target='dist/vendor';
await mkdir(target,{recursive:true});
for(const file of ['three.module.js','three.core.js']) await cp('node_modules/three/build/'+file,target+'/'+file);
for(const file of ['loaders/GLTFLoader.js','loaders/HDRLoader.js','utils/BufferGeometryUtils.js','utils/SkeletonUtils.js','environments/RoomEnvironment.js']){
  const name=file.split('/')[0];
  await mkdir(target+'/'+name,{recursive:true});
  await cp('node_modules/three/examples/jsm/'+file,target+'/'+file);
}
await cp('node_modules/three/LICENSE',target+'/LICENSE');
await cp('node_modules/daisyui/daisyui.css',target+'/daisyui.css');

await cp('node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js',target+'/RoundedBoxGeometry.js');
