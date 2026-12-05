import { daylight } from './daylight.js';
import { createStudioTour } from './studio-tour.js';
import { canStand } from './room-navigation.js';
import { HDRLoader } from './vendor/loaders/HDRLoader.js';
import { furnishStudio } from './sand-furnishings.js';
import { setupComputer } from './computer.js';
import * as THREE from './vendor/three.module.js';

import { RoomEnvironment } from './vendor/environments/RoomEnvironment.js';

import { readingNook } from './reading-nook.js';
import { grain } from './realism.js';
import { GLTFLoader } from './vendor/loaders/GLTFLoader.js';
import { buildCourtyard } from './courtyard.js';

import { RoundedBoxGeometry } from './vendor/RoundedBoxGeometry.js';
import { walnutTexture, wovenRunner, contactTexture, desktopTexture, studioDrawings } from './materials.js';

const spreads = [
  [
    ['Software developer', 'Gaddanti Sai Saran', 'I build web and mobile applications. My projects help students discover campus events and track their academic progress.'],
    ['Education', 'SRM University AP', 'B.Tech in Computer Science and Engineering, 2024–2028. CGPA 9.0/10. I’m also an associate at the university’s Next Tech Lab.']
  ],
  [
    ['Experience · Sep 2026–present', 'Freelance developer', 'I deliver paid web and mobile projects for clients. I build responsive interfaces, connect them to backend APIs, and debug features against client requirements.'],
    ['Internship · Jun–Jul 2026', 'Elevance Skills', 'As a remote software engineering intern, I built features with React, Node.js, Express and MongoDB. I implemented authentication and REST APIs, tested changes and collaborated through GitHub.']
  ],
  [
    ['Selected projects', 'CampusHub', 'Students discover campus events, RSVP and manage events in one place. AI extracts details from posters, and a verification step checks events before publication. The campus rollout projected 400–1,000 students.'],
    ['Selected projects', 'KalCG', 'I built a semester-by-semester CGPA tracker for Kalvium students. It handles academic calculations and limits access to the community. More than 300 college community members use it.']
  ],
  [
    ['Selected projects', 'Sanjeevan', 'I built responsive web components and connected backend services for an AI-assisted health analysis platform. Our team earned runner-up at the Omnitrix Hackathon.'],
    ['CodeFusion · Runner-up', 'Vaaradhi AI', 'Our team built a real-time patient management platform that uses AI agents. The project earned runner-up at the CodeFusion Hackathon.']
  ],
  [
    ['Hackathons', 'Web3 projects', 'I reached the finals at ETHGlobal Mumbai. At the Web3 SSH Hackathon, our team placed in the top 10 with Rescu3, a decentralized platform for recovering from the loss of an Ethereum hardware wallet.'],
    ['Community', 'Open source', 'I contributed to open source through GirlScript Summer of Code and participated in more than ten hackathons.']
  ],
  [
    ['Technical skills', 'Languages & APIs', 'C++, Python, JavaScript, TypeScript and SQL. I work with React, Node.js, Express, FastAPI and REST APIs.'],
    ['Technical skills', 'Data & tooling', 'MongoDB, MySQL, PostgreSQL, Firebase, Supabase, Prisma ORM and Redis. My development tools include Git, GitHub, Docker and Postman.']
  ],
  [
    ['Technical skills', 'AI & foundations', 'OpenAI and Google Gemini APIs, LangChain, LangGraph, AI agents, prompt engineering, tool calling, RAG and embeddings. Foundations include algorithms, data structures, OOP, databases, operating systems, networks and problem solving.'],
    ['Contact', 'Get in touch', 'gaddantisaisaran@gmail.com\n\nGitHub: saisaran2116\nLinkedIn: sai-saran-gaddanti']
  ]
];

const canvas = document.querySelector('#world');
canvas.setAttribute('aria-label','Interactive 3D courtyard and study. Inside, use W, A, S and D to walk. Drag or use the arrow keys to turn. Press Enter to interact at the center of the view.');
window.addEventListener('wheel', event => {
  if (!event.ctrlKey && event.cancelable && !event.target.closest?.('#portrait-book, #selected-work, #computer')) event.preventDefault();
}, { passive: false, capture: true });
const accessibility = matchMedia('(prefers-reduced-motion: reduce)');
let current = 0;
let entered = false;
let enterRoom = () => {};

let sceneChange = () => {};
const get = id => document.getElementById(id);
get('enter').onclick = () => enterRoom();
const workDialog=get('selected-work');
function showWork(){
  if(!workDialog.open)workDialog.showModal();
}
const computer=setupComputer(get('computer'),spreads,workDialog);
get('browse-work').onclick=showWork;
get('monitor-projects').onclick=()=>computer.open();



function go(index) {
  const states = spreads.length + 1; // Zero is the closed book.
  current = (index + states) % states;
  document.body.classList.toggle('reading',current>0);
  sceneChange(current);
  const reader=get('portrait-book');
  reader.hidden=current===0;
  if(current){
    const pages=spreads[current-1].map(([label,title,body])=>{
      const article=document.createElement('article');
      for(const [tag,value] of [['small',label],['h2',title],['p',body]]){
        const element=document.createElement(tag);
        element.textContent=value;
        article.append(element);
      }
      return article;
    });
    get('book-text').replaceChildren(...pages);
    get('book-text').scrollTop=0;
    get('book-back').disabled=current===1;
    get('book-next').disabled=current===spreads.length;
  }
}
get('book-back').onclick=()=>go(current-1);
get('book-next').onclick=()=>go(current+1);
get('book-close').onclick=()=>go(0);
get('book-open').onclick = get('read-portfolio').onclick = () => go(1);
document.addEventListener('keydown', event => {
  if (!current) return;
  if (event.key === 'Escape') go(0);
  if (event.key === 'ArrowRight') go(current + 1);
  if (event.key === 'ArrowLeft' && current > 0) go(current - 1);
});

function buildWorld() {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.shadowMap.enabled = true;
  renderer.localClippingEnabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#e2ddd0');
  scene.fog = new THREE.FogExp2('#b8c2b7', .004);
  const camera = new THREE.PerspectiveCamera(43, 1, .1, 65);
  const material = (color, roughness = .85) => new THREE.MeshStandardMaterial({color, roughness});
  const studio = new RoomEnvironment();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(studio,.035).texture;
  scene.environmentIntensity = .32;
  studio.dispose();
  new HDRLoader().load('./assets/courtyard-sky.hdr', sky=>{
    sky.mapping=THREE.EquirectangularReflectionMapping;
    scene.environment=sky;
    scene.environmentIntensity=.54;
    scene.environmentRotation.y=1.1;
  });
  pmrem.dispose();
  const loader = new THREE.TextureLoader();
  function texture(file, color = false) {
    const map = loader.load('./assets/'+file);
    if(color) map.colorSpace=THREE.SRGBColorSpace;
    map.anisotropy=renderer.capabilities.getMaxAnisotropy();
    return map;
  }
  const wall = material('#657e70',.94);
  const edge = material('#ded8c9');
  const wood = material('#493023');
  const bronze = material('#614737', .38);
  const coat = material('#222b30');
  const paper = material('#d6b18b');
  const leather = material('#662b26');
  const gold = material('#be8c54', .46);
  wood.map=walnutTexture();
  wood.map.anisotropy=renderer.capabilities.getMaxAnisotropy();
  wood.bumpMap=wood.map;wood.bumpScale=.008;wood.roughness=.36;wood.color.set('#ffffff');
  bronze.color.set('#91704d');
  bronze.metalness=.8;
  gold.metalness=.75;
  for(const [surface,amount] of [[wall,.008],[leather,.009],[paper,.002],[coat,.006]]){
    surface.bumpMap=grain();
    surface.bumpScale=amount;
  }
  const glow = new THREE.MeshBasicMaterial({color:'#ffe4ad'});
  function mesh(geometry, mat, x, y, z, parent = scene) {
    const object = new THREE.Mesh(geometry, mat);
    object.position.set(x,y,z);
    object.castShadow = object.receiveShadow = true;
    parent.add(object);
    return object;
  }
  function box(mat, size, pos, parent) {
    const radius=Math.min(.035,Math.min(...size)*.22);
    const geometry=mat===wall || mat.userData.architectural || Math.min(...size)<.04
      ? new THREE.BoxGeometry(...size)
      : new RoundedBoxGeometry(...size,2,radius);
    if(mat.userData.wallFinish){
      const {position,normal,uv}=geometry.attributes;
      for(let i=0;i<position.count;i++){
        const horizontal=Math.abs(normal.getX(i))>.5?position.getZ(i)+pos[2]:position.getX(i)+pos[0];
        uv.setXY(i,horizontal*.37,(position.getY(i)+pos[1])*.37);
      }
    }
    return mesh(geometry, mat, ...pos, parent);
  }
  const roundedDetail=new THREE.SphereGeometry(1,20,14);
  function bulb(mat, size, pos, parent) {
    const object = mesh(roundedDetail, mat, ...pos, parent);
    object.scale.set(...size);
    return object;
  }
  const ambient=new THREE.HemisphereLight('#dce7ee', '#89735b', .65);
  scene.add(ambient);
  const key = new THREE.SpotLight('#ffe0b4', 48, 18, Math.PI / 5, .65);
  key.position.set(3.5, 5.8, 3.7);
  key.target.position.set(.8, 1.2, 0);
  key.castShadow = true;
  key.shadow.mapSize.set(1024,1024);
  key.penumbra=.86;
  key.shadow.normalBias=.015;
  key.shadow.bias = -.00035;
  scene.add(key, key.target);
  const rim = new THREE.PointLight('#dbe7f1', 18, 15);
  rim.position.set(-2.7,3,-3);
  scene.add(rim);

  const boards=texture('hardwood2_diffuse.jpg',true);
  const relief=texture('hardwood2_bump.jpg');
  for(const map of [boards,relief]){
    map.wrapS=map.wrapT=THREE.RepeatWrapping;
    map.repeat.set(3.5,4.2);
  }
  const floor=mesh(new THREE.PlaneGeometry(24,28),new THREE.MeshStandardMaterial({
    map:boards,bumpMap:relief,bumpScale:.009,roughness:.62,color:'#c8ae91'
  }),0,-.022,-4);
  floor.rotation.x=-Math.PI/2;
  floor.castShadow=false;
  // A sunlit study with walnut joinery and a framed entrance.
  const cream=material('#e3d9c7',.78);
  cream.userData.architectural=true;
  cream.bumpMap=grain();cream.bumpScale=.003;
  const charcoal=material('#303a36',.55);
  const green=material('#31533a',.65);green.side=THREE.DoubleSide;
  const plaster=material('#a9a18d',.95);
  plaster.userData.architectural=true;
  plaster.bumpMap=grain();plaster.bumpScale=.006;
  const wallFinish=material('#f0dfbf',.96);
  wallFinish.userData={architectural:true,wallFinish:true};
  wallFinish.map=texture('plaster-diff.jpg',true);
  wallFinish.normalMap=texture('plaster-nor_gl.jpg');
  wallFinish.normalScale.set(.26,.26);
  for(const map of [wallFinish.map,wallFinish.normalMap]){
    map.wrapS=map.wrapT=THREE.RepeatWrapping;
  }
  const upholstery=material('#bd775a',.91);
  upholstery.bumpMap=grain();upholstery.bumpScale=.014;
  const limestone=material('#c5b89e',.68);
  limestone.userData.architectural=true;
  limestone.bumpMap=grain();limestone.bumpScale=.007;
  const joinery=material('#34534c',.65);
  joinery.bumpMap=grain();joinery.bumpScale=.002;
  const oak=material('#bba18a',.54);
  oak.map=texture('hardwood2_diffuse.jpg',true);
  oak.bumpMap=texture('hardwood2_bump.jpg');oak.bumpScale=.004;
  const cove=new THREE.MeshBasicMaterial({color:'#ffd298'});
  box(wallFinish,[14,1.95,.25],[0,.975,-7]);
  box(wallFinish,[14,1.4,.25],[0,6.3,-7]);
  box(wallFinish,[3.1,3.65,.25],[-5.45,3.775,-7]);
  box(wallFinish,[5.1,3.65,.25],[4.45,3.775,-7]);
  for(const x of [-7,7]){
    box(wallFinish,[.2,7,16],[x,3.5,1]);
    box(joinery,[.11,1.18,13],[x*.98,.59,-.5]);
    box(bronze,[.12,.045,13],[x*.98,1.2,-.5]);
  }
  box(cream,[14,.18,16],[0,7,1]);
  for(const x of [-4.6,4.6]){
    box(wood,[.22,.16,15.5],[x,6.82,.85]);
    box(cove,[.042,.016,15.4],[x,6.73,.85]);
  }
  for(const z of [-5.9,-1.5,3.1,7.5]){
    box(cream,[13.8,.14,.2],[0,6.85,z]);
  }
  box(cove,[13.8,.045,.07],[0,6.66,-6.74]);
  box(wood,[14,.16,.14],[0,.09,-6.8]);
  // A continuous window seat occupies the recess below the sill.
  box(joinery,[6.25,.68,1.18],[-1,.42,-6.13]);
  for(const x of [-3.04,-1,1.04]){
    box(oak,[1.91,.48,.045],[x,.43,-5.52]);
    box(bronze,[.43,.034,.038],[x,.55,-5.48]);
  }
  box(bronze,[6.28,.035,1.19],[-1,.78,-6.13]);
  for(let i=0;i<3;i++){
    const x=-3.08+i*2.08;
    box(upholstery,[2.05,.21,1.15],[x,.9,-6.09]);
    box(limestone,[2.05,.52,.19],[x,1.23,-6.6]).rotation.x=-.12;
  }
  for(const x of [-3.34,1.25]){
    const cushion=box(plaster,[.67,.55,.23],[x,1.22,-6.29]);
    cushion.rotation.z=x<0?.16:-.2;cushion.rotation.x=-.21;
  }
  // Large daylight window and slim mullions.
  const windowFrame=material('#d5cbb8',.5);
  for(const x of [-3.9,1.9])box(windowFrame,[.12,3.75,.24],[x,3.8,-6.91]);
  for(const y of [1.95,5.65])box(windowFrame,[5.9,.12,.24],[-1,y,-6.91]);
  for(const x of [-2.0,0])box(windowFrame,[.065,3.6,.15],[x,3.8,-6.87]);
  box(windowFrame,[5.8,.055,.13],[-1,3.8,-6.87]);
  box(cream,[6.1,.12,.58],[-1,1.91,-6.75]);
  const glassMat=new THREE.MeshPhysicalMaterial({color:'#dce8e8',roughness:.08,metalness:.05,transparent:true,opacity:.08,depthWrite:false});
  const glazing=box(glassMat,[5.65,3.55,.015],[-1,3.8,-7]);glazing.castShadow=false;
  // From the courtyard the distant sky card stays below the visible roofline.
  const skylineClip=new THREE.Plane(new THREE.Vector3(0,-1,0),10.3);
  const skyline=mesh(new THREE.PlaneGeometry(29,19.33),
    new THREE.MeshBasicMaterial({toneMapped:false,clippingPlanes:[skylineClip]}),
    -.75,4.15,-16.3);
  skyline.castShadow=false;
  skyline.receiveShadow=false;
  const updateDaylight=daylight(scene,skyline,'./assets/manhattan.jpg');
  let daylightLevel=updateDaylight(new Date()), nextDaylight=0;
  // A nearby roof adds depth in front of the distant city.
  box(plaster,[2.54,5,1.20],[-6.1,-.74,-13.8]);
  box(wood,[2.6,.17,1.25],[-6.1,1.82,-13.8]);
  for(const x of [-6.45,-5.75])box(charcoal,[.07,.48,.07],[x,2.13,-13.8]);
  mesh(new THREE.CylinderGeometry(.55,.55,1.05,32),wood,-6.1,2.88,-13.8);
  mesh(new THREE.ConeGeometry(.64,.32,32),bronze,-6.1,3.56,-13.8);
  for(const y of [2.5,2.84,3.19]){
    mesh(new THREE.CylinderGeometry(.56,.56,.028,32),bronze,-6.1,y,-13.8);
  }
  // Cast-iron balusters in front of the glass give the window a real depth cue.
  for(const y of [1.05,2.44])box(charcoal,[6.65,.055,.055],[-1,y,-8.18]);
  for(let i=0;i<19;i++){
    box(charcoal,[.025,1.39,.025],[-4.19+i*.355,1.74,-8.18]);
  }
  // Linen drapes have continuous folds rather than rigid strips.
  const linen=material('#e5d6be',.98);linen.side=THREE.DoubleSide;linen.bumpMap=grain();linen.bumpScale=.014;
  const curtains=[];
  const curtainButton=get('curtain-control');
  let curtainsClosed=false;
  let curtainProgress=0;
  curtainButton.onclick=()=>{
    curtainsClosed=!curtainsClosed;
    curtainButton.setAttribute('aria-label',curtainsClosed?'Open curtains':'Close curtains');
  };
  for(const x of [-4.3,2.1]) {
    const geo=new THREE.PlaneGeometry(1.0,4.5,48,24);const pos=geo.attributes.position;
    for(let i=0;i<pos.count;i++)pos.setZ(i,Math.sin(pos.getX(i)*Math.PI*12)*.095);
    geo.computeVertexNormals();const curtain=mesh(geo,linen,x,3.25,-6.42);curtains.push(curtain);
  }
  const rail=mesh(new THREE.CylinderGeometry(.025,.025,7.8,16),bronze,-1,5.57,-6.4);rail.rotation.z=Math.PI/2;
  const sun=new THREE.DirectionalLight('#ffce97',1.7);
  sun.position.set(-3,6,-9);sun.target.position.set(2,0,2);
  sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);
  Object.assign(sun.shadow.camera,{left:-15,right:15,top:15,bottom:-15});
  sun.shadow.normalBias=.025;sun.shadow.bias=-.0001;scene.add(sun,sun.target);
  const cabinetDoors=[];
  const cabinetTargets=[];
  function cupboard({parent=scene, x=0, y, z, width, height, depth, count, finish}){
    const bottom=y-height/2+.05;
    box(wood,[width,.10,depth],[x,bottom,z],parent);
    box(wood,[width,.08,depth],[x,y+.03,z],parent);
    box(wood,[width,height,.08],[x,y,z-depth/2],parent);
    const span=width/count;
    for(let i=0;i<=count;i++)box(wood,[.055,height,depth],[x-width/2+i*span,y,z],parent);
    for(let i=0;i<count;i++){
      const side=i%2===0?1:-1;
      const hinge=new THREE.Group();
      hinge.position.set(x-width/2+(i+(side<0?1:0))*span,y,z+depth/2);
      parent.add(hinge);
      const front=box(finish,[span-.045,height-.12,.06],[side*span/2,0,0],hinge);
      const pull=box(bronze,[.17,.027,.07],[side*(span-.14),height*.31,.063],hinge);
      const door={hinge,angle:-side*1.34,open:false};
      front.userData.toggle=pull.userData.toggle=()=>{door.open=!door.open;};
      cabinetTargets.push(front,pull);
      cabinetDoors.push(door);
    }
  }
  // Walnut library with hinged lower cupboards and lit display bays.
  box(joinery,[3.72,5.35,.16],[4.91,2.7,-6.7]);
  cupboard({x:4.91,y:.66,z:-6.3,width:3.72,height:1.20,depth:.88,count:4,finish:plaster});
  for(const x of [3.04,4.9,6.78])box(wood,[.095,4.15,.78],[x,3.34,-6.28]);
  const clothBindings=['#543a35','#65716b','#be9a61','#354653','#7f5446','#8f8770'].map(color=>material(color,.85));
  const libraryStrips=[];
  for(let row=0;row<3;row++){
    const y=1.32+row*1.34;
    box(wood,[3.8,.095,.87],[4.91,y,-6.28]);
    for(let i=0;i<6;i++){
      const x=3.34+i*.215,h=.43+(i*7+row*5)%5*.092;
      const book=box(clothBindings[(i+row*2)%6],[.18,h,.4],[x,y+.05+h/2,-6.20]);
      book.rotation.z=i===5?-.09:0;
      for(const offset of [.14,.19,h-.035]){
        box(gold,[.125,.011,.008],[x,y+offset,-5.994]);
      }
    }
    if(row===1){
      for(let j=0;j<3;j++)box(j%2?paper:coat,[.85,.1,.48],[5.67,y+.1+j*.11,-6.15]);
    }else{
      const profile=[[.12,0],[.24,.06],[.29,.29],[.22,.45],[.09,.55],[.09,.62]].map(([r,h])=>new THREE.Vector2(r,h));
      mesh(new THREE.LatheGeometry(profile,40),row?bronze:cream,5.8,y+.055,-6.2);
    }
    libraryStrips.push(box(cove,[3.58,.022,.025],[4.92,y+1.24,-6.06]));
  }
  box(wood,[3.8,.12,.88],[4.91,5.33,-6.28]);
  const libraryLight=new THREE.PointLight('#ffc286',13,5);
  libraryLight.position.set(5,3.8,-5.4);scene.add(libraryLight);
  // Opal glass pendants over the window seat.
  const pendants=[];
  for(const [x,y] of [[-3.45,4.65],[-2.9,5.16],[-2.42,4.87]]){
    const cordLength=6.8-y-.22;
    mesh(new THREE.CylinderGeometry(.012,.012,cordLength,8),charcoal,x,6.8-cordLength/2,-5.1);
    mesh(new THREE.CylinderGeometry(.072,.082,.13,24),bronze,x,y+.20,-5.1);
    const glass=new THREE.MeshStandardMaterial({color:'#ffedcd',emissive:'#ffcd98',emissiveIntensity:.73,roughness:.24});
    const globe=bulb(glass,[.225,.205,.225],[x,y,-5.1]);
    const light=new THREE.PointLight('#ffd4a1',6,7);
    light.position.set(x,y-.23,-5.1);
    scene.add(light);
    pendants.push({light,glass,globe});
  }
  const enamel=material('#ece9dd',.38);
  const acHousing=box(enamel,[2.42,.69,.45],[-.95,6.12,-6.67]);
  box(charcoal,[2.12,.115,.075],[-.95,5.92,-6.44]);
  const vane=box(enamel,[2.08,.035,.14],[-.95,5.90,-6.39]);
  vane.rotation.x=-.3;
  const acIndicator=bulb(green,[.028,.014,.012],[.05,6.08,-6.438]);

  const fan=new THREE.Group();
  fan.position.set(.65,6.25,-2);
  scene.add(fan);
  mesh(new THREE.CylinderGeometry(.16,.21,.12,32),bronze,.65,6.86,-2);
  mesh(new THREE.CylinderGeometry(.04,.04,.58,16),bronze,.65,6.57,-2);
  bulb(charcoal,[.25,.15,.25],[0,0,0],fan);
  for(let i=0;i<3;i++){
    const arm=new THREE.Group();
    arm.rotation.y=i*2*Math.PI/3;
    fan.add(arm);
    box(bronze,[.46,.05,.095],[.28,0,0],arm);
    const blade=bulb(wood,[.77,.035,.18],[1.02,0,.06],arm);
    blade.rotation.x=.16;
  }
  function plant(x,z,scale=1) {
    const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(scale);scene.add(g);
    const clay=new THREE.MeshStandardMaterial({color:x<0?'#ad7256':'#a5987d',roughness:.84,bumpMap:grain(),bumpScale:.014});
    const profile=[[.21,.04],[.255,.055],[.27,.12],[.35,.40],[.37,.59],[.385,.61],[.382,.65],[.356,.66],[.345,.625],[.325,.53]].map(([r,y])=>new THREE.Vector2(r,y));
    mesh(new THREE.LatheGeometry(profile,64),clay,0,0,0,g);
    mesh(new THREE.CylinderGeometry(.31,.28,.045,48),clay,0,.024,0,g);
    const soil=material('#30241c');mesh(new THREE.CylinderGeometry(.343,.335,.02,48),soil,0,.608,0,g);
    for(let i=0;i<17;i++) {
      const a=i*2.399,h=.85+(i%6)*.18;
      const tip=new THREE.Vector3(Math.cos(a)*.45,.65+h,Math.sin(a)*.45);
      const stem=mesh(new THREE.CylinderGeometry(.009,.014,h,8),green,tip.x*.5,.65+h*.5,tip.z*.5,g);
      stem.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(tip.x,h,tip.z).normalize());
      const shape=new THREE.Shape();shape.moveTo(0,0);shape.bezierCurveTo(-.24,.18,-.19,.48,0,.62);shape.bezierCurveTo(.19,.48,.24,.18,0,0);
      const geo=new THREE.ShapeGeometry(shape,12);const positions=geo.attributes.position;
      for(let v=0;v<positions.count;v++)positions.setZ(v,Math.sin(positions.getY(v)*5)*.07+Math.abs(positions.getX(v))*.3);
      geo.computeVertexNormals();const leaf=mesh(geo,green,tip.x,tip.y,tip.z,g);leaf.rotation.set(.55,a,-.3);
    }
  }
  const nook=readingNook({scene,mesh,box,wood,bronze,paper,leather,linen});
  plant(-5.95,2.7,.98);plant(5.64,-.48,1.02);
  const shadowMap=contactTexture();
  function contact(x,z,w,d,opacity=.55,y=.005){
    const shadow=mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({map:shadowMap,transparent:true,opacity,depthWrite:false}),x,y,z);
    shadow.rotation.x=-Math.PI/2;shadow.castShadow=false;shadow.receiveShadow=false;
  }
  contact(.7,0,7,4.3,.8);contact(-4.72,-3.48,2.68,2.35,.67);contact(-5.95,2.7,1.6,1.5);contact(5.5,-3.3,1.6,1.6);
  // Low woven rug grounds the chair while leaving the timber floor visible.
  const wool=new THREE.MeshStandardMaterial({map:wovenRunner(),roughness:1});
  wool.map.anisotropy=renderer.capabilities.getMaxAnisotropy();
  const rug=mesh(new THREE.PlaneGeometry(7.8,5.5),wool,.62,.012,.32);
  rug.rotation.x=-Math.PI/2;
  rug.castShadow=false;

  // A writing desk with a shallow drawer apron and tapered timber legs.
  box(oak,[5.85,.125,2.65],[.7,1.33,0]);
  box(wood,[5.55,.07,2.34],[.7,1.025,-.03]);
  box(wood,[5.55,.21,.08],[.7,1.15,-1.16]);
  for(const x of [-2.02,-.19,1.59,3.42])box(wood,[.065,.23,2.30],[x,1.15,-.03]);
  for(const x of [-1.94,3.34]){
    for(const z of [-1.07,1.07]){
      const leg=mesh(new THREE.CylinderGeometry(.093,.063,1.08,12),wood,x,.55,z);
      leg.rotation.z=x<0?-.035:.035;
      mesh(new THREE.CylinderGeometry(.067,.065,.08,12),bronze,x+(x<0?-.016:.016),.05,z);
    }
  }
  const drawerHandles=[];
  const drawers=[];
  for(const x of [-1.08,.7,2.48]){
    const drawer=new THREE.Group();
    drawer.position.x=x;
    scene.add(drawer);
    const face=box(oak,[1.73,.234,.052],[0,1.14,1.168],drawer);
    box(wood,[1.63,.03,.86],[0,1.05,.72],drawer);
    for(const side of [-1,1])box(oak,[.042,.17,.86],[side*.8,1.135,.72],drawer);
    box(oak,[1.62,.17,.04],[0,1.135,.30],drawer);
    const note=box(paper,[.65,.026,.42],[-.18,1.083,.77],drawer);
    note.rotation.y=x*.048;
    for(const dx of [-.11,.11])box(bronze,[.027,.035,.06],[dx,1.13,1.22],drawer);
    const grip=box(bronze,[.254,.031,.037],[0,1.13,1.251],drawer);
    const state={drawer,open:false};
    face.userData.toggle=grip.userData.toggle=()=>{state.open=!state.open;};
    drawers.push(state);drawerHandles.push(face,grip);
  }
  const blotter=material('#394f49',.79);blotter.bumpMap=grain();blotter.bumpScale=.003;
  box(blotter,[2.53,.016,1.51],[.65,1.404,.45]);
  new GLTFLoader().load('./assets/workstation.glb', ({scene:pc})=>{
    pc.traverse(part=>{if(part.isMesh)part.castShadow=part.receiveShadow=true;});
    scene.add(pc);renderer.shadowMap.needsUpdate=true;
  });
  const monitorBezel=box(charcoal,[.09,.034,.022],[1.20,1.695,-.865]);
  const screen=mesh(new THREE.PlaneGeometry(1.84,1.026),new THREE.MeshBasicMaterial({map:desktopTexture(),toneMapped:false}),.34,2.23,-.875);
  mesh(new THREE.CylinderGeometry(.205,.175,.023,48),cream,-1.34,1.408,-.4);
  const lip=mesh(new THREE.TorusGeometry(.195,.007,8,48),bronze,-1.34,1.422,-.4);
  lip.rotation.x=Math.PI/2;
  // Ceramic cup with a hollow rim and a recessed coffee surface.
  const cupProfile=[[.09,0],[.12,.02],[.14,.23],[.12,.23],[.105,.04],[0,.04]].map(([x,y])=>new THREE.Vector2(x,y));
  mesh(new THREE.LatheGeometry(cupProfile,48),cream,-1.34,1.405,-.4);
  mesh(new THREE.CylinderGeometry(.115,.115,.004,32),material('#29180e',.25),-1.34,1.59,-.4);
  const handle=mesh(new THREE.TorusGeometry(.075,.019,12,32),cream,-1.19,1.54,-.4);
  contact(-1.34,-.4,.45,.45,.5,1.401);
  const speakerX = -1.26;
  const speakerZ = .52;
  const speakerBody=mesh(new THREE.CylinderGeometry(.205,.23,.18,48),coat,speakerX,1.5,speakerZ);
  mesh(new THREE.CylinderGeometry(.195,.195,.025,48),charcoal,speakerX,1.602,speakerZ);
  const cyan = new THREE.MeshBasicMaterial({color:'#234853'});
  const lightRing = mesh(new THREE.TorusGeometry(.181,.011,10,64),cyan,speakerX,1.618,speakerZ);
  lightRing.rotation.x = -Math.PI/2;
  const hologram = new THREE.Group();
  hologram.position.set(speakerX,1.63,speakerZ);
  scene.add(hologram);
  hologram.visible = false;
  const portrait = new THREE.ShaderMaterial({
    uniforms:{photo:{value:texture('saran-portrait.jpg',true)},time:{value:0}},
    vertexShader:`
      varying vec2 portraitUv;
      void main(){
        portraitUv=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
      }
    `,
    fragmentShader:`
      uniform sampler2D photo;
      uniform float time;
      varying vec2 portraitUv;
      void main(){
        vec2 uv=portraitUv;
        vec2 crop=vec2(.5,.55)+(uv-.5)*.82;
        vec3 pixel=texture2D(photo,crop).rgb;
        float gray=dot(pixel,vec3(.299,.587,.114));
        float fade=1.0-smoothstep(.39,.62,length((uv-.5)*vec2(1.16,.96)));
        float scan=.96+.04*sin(uv.y*330.0-time*6.0);
        float sweep=1.0-smoothstep(.0,.09,abs(uv.y-fract(time*.33)));
        vec3 blue=mix(vec3(.008,.035,.07),vec3(.48,.94,1.),smoothstep(.018,.55,gray));
        vec3 detail=mix(pixel,blue,.60);
        gl_FragColor=vec4(detail,fade*scan*(.96+.04*sweep));
        #include <colorspace_fragment>
      }
    `,
    transparent:true,depthWrite:false,side:THREE.DoubleSide
  });
  const projection=mesh(new THREE.PlaneGeometry(1.23,1.23),portrait,0,.83,0,hologram);
  projection.castShadow=false;
  const beamMaterial=new THREE.MeshBasicMaterial({color:'#59dfff',transparent:true,opacity:.055,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending});
  const beam=mesh(new THREE.CylinderGeometry(.44,.13,.52,40,1,true),beamMaterial,0,.26,0,hologram);
  beam.castShadow=false;
  const speakerButton=get('speaker');
  speakerButton.onclick=()=>{
    hologram.visible=!hologram.visible;
    cyan.color.set(hologram.visible?'#59dfff':'#234853');
    speakerButton.setAttribute('aria-pressed',String(hologram.visible));
  };
  box(wood,[.8,.09,.55],[2.4,1.43,-.4]);
  box(paper,[.76,.065,.52],[2.4,1.50,-.4]);
  const pencil=new THREE.Group();
  pencil.position.set(2.41,1.551,-.39);
  pencil.rotation.y=.36;
  scene.add(pencil);
  mesh(new THREE.CylinderGeometry(.015,.015,.53,6),joinery,0,0,0,pencil).rotation.z=-Math.PI/2;
  mesh(new THREE.ConeGeometry(.015,.055,6),oak,.292,0,0,pencil).rotation.z=-Math.PI/2;
  mesh(new THREE.ConeGeometry(.005,.019,8),charcoal,.318,0,0,pencil).rotation.z=-Math.PI/2;
  mesh(new THREE.CylinderGeometry(.24,.28,.05,32),bronze,2.65,1.44,-.9);
  box(bronze,[.035,1.05,.035],[2.65,1.97,-.9]);
  const lampShade=mesh(new THREE.LatheGeometry([[.29,0],[.307,.015],[.30,.045],[.26,.17],[.17,.25],[.075,.28],[.068,.32]].map(([r,y])=>new THREE.Vector2(r,y)),64),joinery,2.65,2.31,-.9);
  const reflector=mesh(new THREE.SphereGeometry(.283,48,16,0,Math.PI*2,0,Math.PI/2),cream,2.65,2.326,-.9);
  reflector.scale.y=.72;reflector.material=cream.clone();reflector.material.side=THREE.BackSide;
  mesh(new THREE.CylinderGeometry(.052,.063,.09,24),bronze,2.65,2.65,-.9);
  const cable=new THREE.CatmullRomCurve3([[2.7,1.43,-.88],[2.98,1.407,-1.03],[3.1,1.4,-1.33],[3.11,1.17,-1.4],[3.06,.3,-1.44]].map(v=>new THREE.Vector3(...v)));
  mesh(new THREE.TubeGeometry(cable,30,.013,8,false),charcoal,0,0,0);
  const deskLight=new THREE.PointLight('#ffdcaa',5,4);deskLight.position.set(2.65,2.3,-.9);scene.add(deskLight);
  const coffeeBar=new THREE.Group();
  coffeeBar.position.set(5.83,0,-2.76);
  coffeeBar.rotation.y=-Math.PI/2;
  scene.add(coffeeBar);
  cupboard({parent:coffeeBar,y:.73,z:0,width:2.30,height:1.36,depth:1.52,count:2,finish:oak});
  box(limestone,[2.42,.11,1.63],[0,1.465,0],coffeeBar);
  const foyer=new THREE.Group();scene.add(foyer);
  const flowers=[];
  const flowerTargets=[];
  const stemMaterial=material('#36552c',.85);
  const pollenMaterial=material('#513c29',.96);
  const petalMaterials=['#fff2d8','#d9967e','#d77654'].map(color=>{
    const petals=material(color,.92);petals.side=THREE.DoubleSide;return petals;
  });
  const petalGeometry=new THREE.PlaneGeometry(1,1,10,12);
  const petals=petalGeometry.attributes.position;
  for(let v=0;v<petals.count;v++){
    const u=petals.getX(v)*2,t=petals.getY(v)+.5;
    const width=.14*Math.pow(Math.sin(Math.PI*t*.87),.7);
    petals.setXYZ(v,u*width,.025+t*.19-.028*u*u*t,
      .045*t*t+.033*u*u*t+.009*Math.sin(u*9+t*5)*t);
  }
  petalGeometry.computeVertexNormals();
  const flowerHitMaterial=new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false});
  const {door,doorHinge,gardenEnd,breeze}=buildCourtyard(foyer,{box,mesh,material,bronze,wood,limestone,wallFinish});
  new GLTFLoader().load('./assets/courtyard-house.glb', ({scene: architecture})=>{
    const fittings=architecture.children.filter(part=>/^(Coffered|Woven|Walnut|Inlaid)/.test(part.name));
    for(const part of fittings){
      part.traverse(object=>{
        if(object.isMesh)object.castShadow=object.receiveShadow=true;
      });
      scene.add(part);
    }
    renderer.shadowMap.needsUpdate=true;
  }, undefined, error=>console.warn('Using the lightweight study fittings.',error));
  const porchSun=new THREE.DirectionalLight('#ffe4b6',2.15);
  porchSun.position.set(-7,8,12);
  porchSun.target.position.set(0,1.5,5.2);
  porchSun.castShadow=true;
  Object.assign(porchSun.shadow.camera,{left:-9,right:9,top:7,bottom:-7,far:34});
  porchSun.shadow.mapSize.set(2048,2048);
  porchSun.shadow.normalBias=.016;
  foyer.add(porchSun,porchSun.target);
  for(const side of [-1,1]){
    const vessel=[[.13,0],[.22,.04],[.30,.26],[.29,.48],[.14,.62],[.11,.72],[.085,.72],[.09,.60]];
    mesh(new THREE.LatheGeometry(vessel.map(([r,h])=>new THREE.Vector2(r,h)),48),side<0?upholstery:cream,side*3.73,1.1,5.39,foyer);
    for(let i=0;i<5;i++){
      const flower=new THREE.Group();
      flower.position.set(side*3.73,1.70,5.42);
      foyer.add(flower);
      const angle=i*2.4;
      const tip=new THREE.Vector3(Math.cos(angle)*.34,.62+(i%3)*.19,Math.sin(angle)*.18+.08);
      const curve=new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(0,-.12,0),new THREE.Vector3(tip.x*.35,.4,tip.z*.4),tip);
      mesh(new THREE.TubeGeometry(curve,16,.016,8,false),stemMaterial,0,0,0,flower);
      for(const t of [.3,.56]){
        const point=curve.getPoint(t);
        const leaf=bulb(stemMaterial,[.065,.19,.018],[point.x,point.y,point.z],flower);
        leaf.rotation.z=(t===.3?-1:1)*.9;
      }
      const bloom=new THREE.Group();
      bloom.position.copy(tip);
      bloom.rotation.set(-.40+.22*Math.sin(angle),Math.cos(angle)*.52,angle*.1);
      flower.add(bloom);
      for(let petal=0;petal<6;petal++){
        const petalMesh=mesh(petalGeometry,petalMaterials[(i+(side>0?1:0))%3],0,0,petal%2*.016,bloom);
        petalMesh.rotation.z=petal*Math.PI/3+.09*Math.sin(i+petal);
        petalMesh.scale.y=.85+.17*Math.sin(petal*2+i);
      }
      bulb(pollenMaterial,[.046,.046,.026],[0,0,.04],bloom);
      const hit=mesh(new THREE.SphereGeometry(.28,12,8),flowerHitMaterial,0,0,0,bloom);
      // Lay the flower along its own shelf, with the petals facing upward.
      const restRotation=new THREE.Euler(-Math.PI/2,0,-side*Math.PI/2);
      flower.rotation.copy(restRotation);
      bloom.remove(hit);
      const bounds=new THREE.Box3().setFromObject(flower,true);
      bloom.add(hit);
      const start=flower.position.clone();
      const rest=start.clone();
      rest.x+=side*(side<0?.38+i*.09:.08+i*.03);
      rest.y+=1.098-bounds.min.y;
      rest.z+=5.39-bounds.getCenter(new THREE.Vector3()).z;
      flower.rotation.set(0,0,0);
      const state={group:flower,plucked:false,progress:0,start,rest,restRotation};
      hit.userData.flower=state;
      flowers.push(state);
      flowerTargets.push(hit);
    }
  }
  // Local flower poses and shelf bounds are measured before placing the assembled facade.
  foyer.position.z=3.6;
  const entranceZ=5.04+foyer.position.z;
  const entranceCords = [-2.3, 2.3].map((x, index)=>{
    const button = get(index === 0 ? 'left-cord' : 'right-cord');
    const diffuser = glow.clone();
    box(bronze,[.21,.58,.09],[x,2.67,5.31],foyer);
    box(bronze,[.08,.08,.18],[x,2.53,5.40],foyer);
    mesh(new THREE.CylinderGeometry(.103,.103,.53,36),diffuser,x,2.72,5.47,foyer);
    for (const y of [2.44,3.0]) mesh(new THREE.CylinderGeometry(.115,.115,.045,36),bronze,x,y,5.47,foyer);
    const light = new THREE.PointLight('#ffe2b5',7,4);
    light.position.set(x,2.65,5.5);
    foyer.add(light);
    const anchorY = 2.42;
    const length = .72;
    const ropeMaterial = material('#bba788',.94);
    ropeMaterial.bumpMap = grain();
    ropeMaterial.bumpScale = .008;
    const rope = mesh(new THREE.CylinderGeometry(.017,.017,length,12),ropeMaterial,x,anchorY-length/2,5.47,foyer);
    const grip = mesh(new THREE.CapsuleGeometry(.044,.09,6,16),bronze,x,anchorY-length-.052,5.47,foyer);
    const pull = {distance:0,target:0};
    let startY = null;
    button.onpointerdown = event=>{
      if(event.button!==0)return;
      startY = event.clientY;
      pull.target = .07;
      button.setPointerCapture(event.pointerId);
    };
    button.onpointermove = event=>{
      if(startY!==null)pull.target = THREE.MathUtils.clamp((event.clientY-startY)/160,.07,.32);
    };
    button.onpointerup = button.onpointercancel = button.onlostpointercapture = ()=>{
      startY = null;
      pull.target = 0;
    };
    button.onclick = ()=>{
      const on = light.intensity === 0;
      light.intensity = on ? 7 : 0;
      diffuser.color.set(on ? '#ffe4ad' : '#524b40');
      button.setAttribute('aria-pressed', String(on));
    };
    return {button, rope, grip, pull, anchorY, length};
  });
  // Restrained architectural artwork, inside and outside the study.
  function framedArt(x,y,z,w,h,parent=scene,variant=0){
    box(wood,[w+.10,h+.10,.075],[x,y,z],parent);
    box(cream,[w,h,.02],[x,y,z+.045],parent);
    const map=texture(variant?'mountains-print.jpg':'woodland-print.jpg',true);
    // Crop the print to its mat opening while retaining the photograph's proportions.
    map.onUpdate=()=>{
      const image=map.image;
      if(!image?.width)return;
      const fit=(w*.84)/(h*.82)/(image.width/image.height);
      map.repeat.set(Math.min(1,fit),Math.min(1,1/fit));
      map.offset.set((1-map.repeat.x)/2,(1-map.repeat.y)/2);
      map.onUpdate=null;
    };
    return mesh(new THREE.PlaneGeometry(w*.84,h*.82),new THREE.MeshStandardMaterial({map,roughness:.92}),x,y,z+.058,parent);
  }
  box(oak,[2.61,1.81,.10],[-5.43,3.55,-6.77]);
  mesh(new THREE.PlaneGeometry(2.50,1.68),new THREE.MeshStandardMaterial({
    map:studioDrawings(),roughness:1
  }),-5.43,3.55,-6.70);

  // An actual clock face with hands updated from local time.
  const clockGroup=new THREE.Group();clockGroup.position.set(4.8,6.12,-6.77);scene.add(clockGroup);
  const clockRim=mesh(new THREE.CylinderGeometry(.43,.43,.075,64),bronze,0,0,0,clockGroup);clockRim.rotation.x=Math.PI/2;
  const clockFace=mesh(new THREE.CircleGeometry(.39,64),cream,0,0,.04,clockGroup);
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6;const tick=box(charcoal,[.015,.045,.008],[Math.sin(a)*.335,Math.cos(a)*.335,.05],clockGroup);tick.rotation.z=-a;
  }
  const hourHand=new THREE.Group(),minuteHand=new THREE.Group();clockGroup.add(hourHand,minuteHand);
  box(charcoal,[.038,.216,.012],[0,.087,.06],hourHand);
  box(charcoal,[.022,.332,.012],[0,.139,.07],minuteHand);
  const clockMark=document.createElement('canvas');
  clockMark.width=256;
  clockMark.height=96;
  const clockInk=clockMark.getContext('2d');
  clockInk.font='bold 70px Georgia';
  clockInk.textAlign='center';
  clockInk.textBaseline='middle';
  clockInk.fillStyle='#303a36';
  clockInk.fillText('IST',128,47);
  const markTexture=new THREE.CanvasTexture(clockMark);
  markTexture.colorSpace=THREE.SRGBColorSpace;
  const mark=mesh(new THREE.PlaneGeometry(.30,.113),
    new THREE.MeshBasicMaterial({map:markTexture,transparent:true,depthWrite:false}),
    0,-.187,.044,clockGroup);
  mark.castShadow=false;

  let entryProgress=0;
  let travel=null;
  enterRoom=()=>{
    if(entered || travel)return;
    drag=null;
    travel={start:performance.now(), orbit, exiting:false};
    entered=true;
    get('enter').hidden=true;
    document.body.classList.add('entered');
    document.body.classList.add('walking');
  };

  function illustration(title, subtitle, color, description, side) {
    const art = document.createElement('canvas');
    art.width=768;
    art.height=960;
    const ctx=art.getContext('2d');
    ctx.fillStyle=color;
    ctx.fillRect(0,0,768,960);
    const patina=ctx.createRadialGradient(384,420,100,384,420,640);
    patina.addColorStop(0,'rgba(255,240,200,.08)');
    patina.addColorStop(1,description?'rgba(85,60,35,.09)':'rgba(12,27,31,.28)');
    ctx.fillStyle=patina;
    ctx.fillRect(0,0,768,960);
    for(let i=0;i<27000;i++){
      ctx.fillStyle=i%2?'rgba(60,38,24,.09)':'rgba(246,225,187,.09)';
      ctx.fillRect(Math.random()*768,Math.random()*960,1+Math.random()*3,1);
    }
    const margin=106;
    ctx.strokeStyle='#ac895e';
    ctx.lineWidth=2;
    ctx.textAlign=description?'left':'center';
    if(description){
      const fold=ctx.createLinearGradient(side===0?768:0,0,side===0?685:83,0);
      fold.addColorStop(0,'rgba(66,48,29,.18)');
      fold.addColorStop(.35,'rgba(93,69,45,.05)');
      fold.addColorStop(1,'rgba(93,69,45,0)');
      ctx.fillStyle=fold;ctx.fillRect(0,0,768,960);
      ctx.fillStyle='#8f472e';
      ctx.font='25px monospace';
      ctx.fillText(subtitle,margin,144,556);
      ctx.fillStyle='#39392e';
      ctx.font='italic 70px Georgia';
      ctx.fillText(title,margin,284,556);
      ctx.fillRect(margin,344,74,5);
      ctx.fillStyle='#273633';
    }else{
      ctx.fillStyle='#ffffff10';
      for(let x=0;x<768;x+=4)ctx.fillRect(x,0,1,960);
      ctx.fillStyle='#2c211d20';
      for(let y=0;y<960;y+=3)ctx.fillRect(0,y,768,1);
      ctx.fillStyle='#733e32';ctx.fillRect(0,0,51,960);
      ctx.strokeStyle='#d9b387';ctx.lineWidth=3;
      ctx.strokeRect(76,37,655,886);
      // Foil-stamped arch motif echoes the threshold of the courtyard.
      for(let ring=0;ring<3;ring++){
        const radius=101-ring*14;
        ctx.beginPath();ctx.arc(402,285,radius,Math.PI,0);
        ctx.lineTo(402+radius,325);ctx.moveTo(402-radius,285);ctx.lineTo(402-radius,325);ctx.stroke();
      }
      ctx.fillStyle='#f1e6d0';ctx.fillRect(108,370,560,220);
      ctx.fillStyle='#44392f';ctx.font='italic 90px Georgia';
      ctx.fillText(title,388,482,490);
      ctx.font='23px monospace';ctx.fillText(subtitle,388,544,480);
    }
    if(description){
      ctx.font='34px Georgia';
      ctx.textAlign='left';
      let lineY=437;
      for(const paragraph of description.split('\n')){
        let line='';
        for(const word of paragraph.split(/\s+/)){
          const candidate=line?line+' '+word:word;
          if(line && ctx.measureText(candidate).width>556){
            ctx.fillText(line,106,lineY);
            lineY+=47;
            line=word;
          }else line=candidate;
        }
        ctx.fillText(line,106,lineY);
        lineY+=47;
      }
    }
    const texture = new THREE.CanvasTexture(art);
    texture.colorSpace=THREE.SRGBColorSpace;
    texture.anisotropy=renderer.capabilities.getMaxAnisotropy();
    return texture;
  }

  const book = new THREE.Group();
  scene.add(book);
  book.position.set(.61,1.405,.5);
  book.scale.setScalar(.72);
  box(leather,[2.1,.057,1.49],[0,.025,0],book);
  const pageStack=box(paper,[1.99,.115,1.40],[0,.104,0],book);
  for(let i=0;i<6;i++) box(wood,[1.99,.002,.009],[0,.06+i*.016,.702],book);
  box(leather,[.07,.183,1.49],[-1.028,.097,0],book);
  const hinge = new THREE.Group();
  book.add(hinge);
  hinge.position.set(-1.03,.177,0);
  const cover = box(leather,[2.08,.062,1.49],[1.04,0,0],hinge);
  function printSurface(texture,x,y,parent) {
    const object=mesh(new THREE.PlaneGeometry(2.07,1.48,24,1),new THREE.MeshStandardMaterial({map:texture,roughness:1}),x,y,0,parent);
    object.rotation.x=-Math.PI/2;
    object.castShadow=false;
    return object;
  }
  printSurface(illustration('Portfolio','GADDANTI SAI SARAN','#29483d'),1.04,.032,hinge);
  const pageTextures=spreads.map(spread=>spread.map(([label,title,body],side)=>{
    const map=illustration(title,label.toUpperCase(),'#f3eadd',body,side);
    if(side===0){
      map.repeat.y=-1;
      map.offset.y=1;
    }
    return map;
  }));
  const verso=printSurface(pageTextures[0][0],1.04,-.032,hinge);
  verso.rotation.z=Math.PI;
  verso.material.side=THREE.DoubleSide;
  const page=printSurface(pageTextures[0][1],0,.165,book);
  const turning=new THREE.Group();
  book.add(turning);
  turning.position.set(-1.02,.18,0);
  const leaf=printSurface(pageTextures[0][1],1.02,0,turning);
  leaf.material.side=THREE.DoubleSide;
  const leafVertices=leaf.geometry.attributes.position;
  turning.visible=false;
  const readingScene=new THREE.Scene();
  readingScene.background=new THREE.Color('#392d2b');
  readingScene.environment=scene.environment;
  readingScene.environmentIntensity=.45;
  readingScene.add(new THREE.HemisphereLight('#fff3dd','#5b4633',2));
  // Frame the flat spread on both axes so the pages fill the viewport.
  const readingCamera=new THREE.OrthographicCamera(-1.51,1.51,.542,-.542,.1,25);
  readingCamera.up.set(0,0,-1);
  readingCamera.position.set(-.738,4,0);
  readingCamera.lookAt(-.738,0,0);
  const deskBulb=mesh(new THREE.SphereGeometry(.065,16,12),glow,2.65,2.36,-.9);
  const viewport={left:0,top:0,width:0,height:0};
  const projected=new THREE.Vector3();
  function placeTarget(id,x,y,z,show){
    const button=get(id);
    projected.set(x,y,z).project(camera);
    button.hidden=!show || Math.abs(projected.z)>1 || Math.abs(projected.x)>.98 || Math.abs(projected.y)>.98;
    button.style.left=`${viewport.left+(projected.x*.5+.5)*viewport.width}px`;
    button.style.top=`${viewport.top+(.5-projected.y*.5)*viewport.height}px`;
  }
  const dustGeometry=new THREE.BufferGeometry();
  const points=Array.from({length:330},(_,i)=>{
    const variation=Math.sin(i*311.17)*43758.5453;
    return variation-Math.floor(variation);
  });
  dustGeometry.setAttribute('position',new THREE.Float32BufferAttribute(points.map((p,i)=>p*[10,5,9][i%3]-[5,0,6][i%3]),3));
  const dust=new THREE.Points(dustGeometry,new THREE.PointsMaterial({color:'#cfaa8a',size:.009,transparent:true,opacity:.45,depthWrite:false}));
  scene.add(dust);

  const look=new THREE.Vector3(-1,1.55,0);
  const destination=new THREE.Vector3();
  const aim=new THREE.Vector3();
  const cursor=new THREE.Vector2();
  const raycaster=new THREE.Raycaster();
  let transition=0;
  let elapsed=0;
  let last=performance.now();
  let compact=false;

  const entranceHeight=2.92;
  let entranceDistance;
  const defaultAngle=0;
  let orbit=defaultAngle, targetOrbit=defaultAngle;
  function resetEntranceCamera(){
    orbit=targetOrbit=defaultAngle;
    camera.position.set(Math.sin(orbit)*entranceDistance,entranceHeight+.42,entranceZ+Math.cos(orbit)*entranceDistance);
    look.set(0,entranceHeight,entranceZ);
    camera.lookAt(look);
  }
  function resize() {
    const bounds=get('stage').getBoundingClientRect();
    Object.assign(viewport,{left:bounds.left,top:bounds.top,width:bounds.width,height:bounds.height});
    compact=viewport.width<=720;
    camera.aspect=viewport.width/viewport.height;
    const bookHalfHeight=Math.max(1.09,1.64/camera.aspect);
    readingCamera.top=bookHalfHeight;
    readingCamera.bottom=-bookHalfHeight;
    readingCamera.right=bookHalfHeight*camera.aspect;
    readingCamera.left=-readingCamera.right;
    readingCamera.updateProjectionMatrix();
    const halfWidth=compact?3.90:7.35;
    entranceDistance=.67+Math.max(3.53,halfWidth/camera.aspect)/Math.tan(THREE.MathUtils.degToRad(43/2));
    if(!entered)resetEntranceCamera();
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));
    renderer.setSize(viewport.width,viewport.height,false);
  }
  resize();
  new ResizeObserver(resize).observe(get('stage'));
  addEventListener('resize',resize);
  sceneChange=(index)=>{
    const parent=index ? readingScene : scene;
    if(book.parent!==parent){
      parent.add(book);
      book.scale.set(.72,.72,index?1.25:.72);
      book.position.set(...(index ? [0,0,0] : [.61,1.405,.42]));
    }
    turning.visible=index>=2 && !accessibility.matches;
    leaf.material.map=page.material.map;
    if(index) [verso.material.map,page.material.map]=pageTextures[index-1];
    transition=turning.visible?1:0;
  };
  function pick(event) {
    if(travel || tour.moving)return;
    cursor.set((event.clientX-viewport.left)/viewport.width*2-1,1-(event.clientY-viewport.top)/viewport.height*2);
    raycaster.setFromCamera(cursor,current ? readingCamera : camera);
    const targets=current ? [cover,verso,pageStack,page] : !entered ? [doorHinge,...flowerTargets.filter(hit=>!hit.userData.flower.plucked)] : [cover,pageStack,...curtains,doorHinge,...switches];
    const hit=raycaster.intersectObjects(targets)[0]?.object;
    for(let object=hit;object;object=object.parent){
      if(object===doorHinge)return door;
    }
    return hit;
  }
  // Complete the wall behind the visitor, revealed after the entrance animation.
  const rear=new THREE.Group();
  scene.add(rear);
  rear.visible=false;
  let deskLampOn=true;
  lampShade.userData.toggle=()=>{deskLampOn=!deskLampOn;deskBulb.material=deskLampOn?glow:cream;};
  const screenLit=screen.material;
  const screenDark=material('#161916',.23);
  monitorBezel.userData.toggle=()=>{screen.material=screen.material===screenLit?screenDark:screenLit;};
  screen.userData.toggle=()=>{
    if(screen.material===screenDark)monitorBezel.userData.toggle();
    else computer.open();
  };
  speakerBody.userData.toggle=()=>speakerButton.click();
  const switches=[lampShade,nook.shade,screen,monitorBezel,speakerBody,...drawerHandles,...cabinetTargets];
  const animateFurniture=furnishStudio(scene,switches,()=>{renderer.shadowMap.needsUpdate=true;},grain(),wood);
  function rockerSwitch(name,x,y,z,parent,onChange){
    const rocker=box(enamel,[.27,.36,.1],[x,y,z],parent);
    let on=true;
    rocker.rotation.x=.15;
    rocker.userData.name=name;
    rocker.userData.toggle=()=>{
      on=!on;
      rocker.rotation.x=on?.15:-.15;
      onChange(on);
    };
    switches.push(rocker);
    return rocker;
  }
  function deviceLabel(text,width,height,parent,x,y,z,background,ink){
    const panel=document.createElement('canvas');
    panel.width=512; panel.height=160;
    const ctx=panel.getContext('2d');
    ctx.fillStyle=background;ctx.fillRect(0,0,512,160);
    ctx.font='bold 92px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillStyle=ink;ctx.fillText(text,256,85,475);
    const map=new THREE.CanvasTexture(panel);map.colorSpace=THREE.SRGBColorSpace;
    return mesh(new THREE.PlaneGeometry(width,height),new THREE.MeshBasicMaterial({map}),x,y,z,parent);
  }
  box(bronze,[.38,.62,.10],[-5.23,2.22,-6.78]);
  const pendantCords=[];
  pendants.forEach(({light,glass,globe},i)=>{
    const x=light.position.x+.27, z=light.position.z;
    const length=.56+i*.045;
    mesh(new THREE.CylinderGeometry(.009,.009,length,8),bronze,x,light.position.y-length/2,z);
    const pull=bulb(bronze,[.052,.087,.052],[x,light.position.y-length,z]);
    let on=true;
    const cord={pull,restY:pull.position.y,t:1};
    pendantCords.push(cord);
    globe.userData.toggle=pull.userData.toggle=()=>{
      cord.t=0;
      on=!on;
      light.visible=on;
      glass.emissiveIntensity=on?.73:0;
      glass.color.set(on?'#ffedcd':'#9b9992');
      pull.rotation.z=on?0:.12;
    };
    switches.push(globe,pull);
  });
  let fanOn=true,fanSpeed=2.8,acOn=true;
  const fanControl=new THREE.Group();
  fanControl.position.set(-6.76,2.09,3.10);fanControl.rotation.y=Math.PI/2;
  scene.add(fanControl);
  box(bronze,[.44,.58,.075],[0,0,.012],fanControl);
  const fanSwitch=rockerSwitch('Ceiling fan',0,-.025,.085,fanControl,on=>{
    fanOn=on;
    get('fan-control').setAttribute('aria-pressed',String(on));
  });
  get('fan-control').onclick=()=>fanSwitch.userData.toggle();
  deviceLabel('FAN',.28,.085,fanControl,0,.354,.068,'#534637','#fff2cf');
  fan.traverse(part=>{
    if(!part.isMesh)return;
    part.userData.toggle=fanSwitch.userData.toggle;
    switches.push(part);
  });
  rockerSwitch('Library lighting',3.25,1.54,-5.80,scene,on=>{
    libraryLight.visible=on;
    for(const strip of libraryStrips)strip.material=on?cove:wood;
  });
  box(bronze,[.36,.47,.050],[3.25,1.54,-5.87]);

  const remote=new THREE.Group();
  remote.position.set(2.23,1.438,.68);
  remote.rotation.set(-Math.PI/2,0,-.20);
  scene.add(remote);
  const handset=box(enamel,[.34,.65,.085],[0,0,0],remote);
  const lcd=deviceLabel('24°',.245,.13,remote,0,.176,.048,'#b7cbb9','#253c33');
  const power=deviceLabel('POWER',.21,.10,remote,0,-.012,.052,'#36574c','#fff5db');
  deviceLabel('AC',.14,.06,remote,0,-.2,.05,'#dedbd0','#263a34');
  handset.userData.name='Air conditioner remote';
  acHousing.userData.toggle=power.userData.toggle=handset.userData.toggle=()=>{
    acOn=!acOn;
    lcd.visible=acOn;
    acIndicator.visible=acOn;
    get('ac-control').setAttribute('aria-pressed',String(acOn));
  };
  get('ac-control').onclick=()=>handset.userData.toggle();
  switches.push(handset,power,acHousing);
  // The building has one physical doorway. Art and its light switches sit on the side returns.
  for(const side of [-1,1]){
    const gallery=new THREE.Group();
    gallery.position.set(side*6.84,3.32,4.4);
    gallery.rotation.y=-side*Math.PI/2;
    rear.add(gallery);
    const print=framedArt(0,0,0,1.72,2.12,gallery,side>0?1:0);
    print.userData.toggle=()=>computer.open('photos',side>0?0:1);
    switches.push(print);
    box(bronze,[1.24,.09,.18],[0,1.28,.16],gallery);
    const diffuser=box(glow,[1.12,.025,.10],[0,1.22,.16],gallery);
    const wash=new THREE.PointLight('#ffd4a0',12,6);
    wash.position.set(0,1.17,.56);
    gallery.add(wash);
    box(bronze,[.39,.50,.06],[side*1.14,-.33,.02],gallery);
    rockerSwitch('Picture light',side*1.14,-.33,.10,gallery,on=>{
      wash.visible=on;
      diffuser.material=on?glow:cream;
    });
  }
  // A shallow console sits below the print on the side wall, clear of the exit.
  const consoleTable=new THREE.Group();
  consoleTable.position.set(6.36,0,4.4);
  consoleTable.rotation.y=-Math.PI/2;
  rear.add(consoleTable);
  box(oak,[3.72,.10,.78],[0,1.25,0],consoleTable);
  box(joinery,[3.54,.045,.68],[0,.87,0],consoleTable);
  box(joinery,[3.54,.37,.062],[0,1.04,-.315],consoleTable);
  for(const x of [-1.77,0,1.77])box(joinery,[.045,.37,.68],[x,1.04,0],consoleTable);
  for(const x of [-1.62,1.62])for(const z of [-.24,.24]){
    mesh(new THREE.CylinderGeometry(.062,.042,.91,16),wood,x,.46,z,consoleTable);
  }
  for(const x of [-.88,.88]){
    const drawer=new THREE.Group();
    drawer.position.x=x;
    consoleTable.add(drawer);
    const face=box(joinery,[1.72,.29,.035],[0,1.04,.352],drawer);
    const knob=bulb(bronze,[.05,.05,.039],[0,1.04,.39],drawer);
    box(wood,[1.65,.036,.61],[0,.92,.028],drawer);
    for(const side of [-1,1])box(oak,[.035,.195,.61],[side*.80,1.015,.028],drawer);
    box(wood,[1.62,.195,.033],[0,1.015,-.27],drawer);
    box(paper,[.57,.038,.29],[.26,.963,.05],drawer);
    const state={drawer,open:false,distance:.46};
    drawers.push(state);
    face.userData.toggle=knob.userData.toggle=()=>{state.open=!state.open;};
    switches.push(face,knob);
  }
  for(let i=0;i<3;i++){
    const volume=new THREE.Group();
    volume.position.set(-.94+i*.025,1.33+i*.094,.02);
    volume.rotation.y=.08-i*.07;
    consoleTable.add(volume);
    box(clothBindings[i+1],[.84,.096,.54],[0,0,0],volume);
    box(paper,[.79,.066,.51],[.028,0,.018],volume);
  }
  const vaseProfile=[[.095,0],[.18,.05],[.22,.24],[.19,.40],[.108,.49],[.105,.59],[.085,.59],[.085,.49]];
  mesh(new THREE.LatheGeometry(vaseProfile.map(([r,y])=>new THREE.Vector2(r,y)),40),cream,1.08,1.31,-.03,consoleTable);
  for(let i=0;i<5;i++){
    const direction=i*2.40;
    const tip=new THREE.Vector3(.36*Math.cos(direction),.84+i*.09,.18*Math.sin(direction));
    const stalk=new THREE.QuadraticBezierCurve3(new THREE.Vector3(0,.49,0),new THREE.Vector3(0,.72,0),tip);
    mesh(new THREE.TubeGeometry(stalk,9,.009,6,false),bronze,1.08,1.31,-.03,consoleTable);
    for(const t of [.53,.74,.93]){
      const point=stalk.getPoint(t);
      const leaf=bulb(green,[.05,.105,.017],[1.08+point.x,1.31+point.y,point.z-.03],consoleTable);
      leaf.rotation.set(.28,direction,.45*Math.cos(direction));
    }
  }
  const sign=document.createElement('canvas');
  sign.width=640;
  sign.height=200;
  const ink=sign.getContext('2d');
  ink.fillStyle='#243933';
  ink.fillRect(0,0,640,200);
  ink.strokeStyle='#cfb17d';
  ink.lineWidth=4;
  ink.strokeRect(10,10,620,180);
  ink.fillStyle='#fff3d5';
  ink.font='76px Georgia';
  ink.textAlign='center';
  ink.fillText('E X I T',320,127);
  const signMap=new THREE.CanvasTexture(sign);
  signMap.colorSpace=THREE.SRGBColorSpace;
  const exitSign=mesh(new THREE.PlaneGeometry(.8,.25),
    new THREE.MeshBasicMaterial({map:signMap}),1.49,3.80,-.083,doorHinge);
  exitSign.rotation.y=Math.PI;

  const roomEye=new THREE.Vector3(0,2.94,6.58);
  const homeYaw=Math.atan2(roomEye.x-.35,roomEye.z+2.3);
  const homePitch=Math.atan2(1.86-roomEye.y,Math.hypot(roomEye.x-.35,roomEye.z+2.3));
  let yaw=homeYaw, pitch=homePitch;
  let viewYaw=yaw,viewPitch=pitch;
  let drag=null, suppressClick=false;
  const tour=createStudioTour();
  const standingEye=roomEye.clone();
  const movementKeys=new Set(['KeyW','KeyA','KeyS','KeyD']);
  const heldKeys=new Set();
  const velocity=new THREE.Vector2();
  const computerDialog=get('computer');
  function resetMovement(){
    heldKeys.clear();
    velocity.set(0,0);
  }
  function movementAvailable(){
    return entered && !travel && !tour.moving && !current && !workDialog.open && !computerDialog.open;
  }
  function moveVisitor(dt){
    if(!movementAvailable()){
      resetMovement();
      return;
    }
    const forward=Number(heldKeys.has('KeyW'))-Number(heldKeys.has('KeyS'));
    const strafe=Number(heldKeys.has('KeyD'))-Number(heldKeys.has('KeyA'));
    const pace=2.8/Math.max(1,Math.hypot(forward,strafe));
    const sin=Math.sin(viewYaw),cos=Math.cos(viewYaw);
    const targetX=(strafe*cos-forward*sin)*pace;
    const targetZ=(-forward*cos-strafe*sin)*pace;
    const smoothing=accessibility.matches?1:1-Math.exp(-dt*18);
    velocity.x=THREE.MathUtils.lerp(velocity.x,targetX,smoothing);
    velocity.y=THREE.MathUtils.lerp(velocity.y,targetZ,smoothing);
    if(velocity.lengthSq()<.0001)return;
    const previousX=standingEye.x,previousZ=standingEye.z;
    const nextX=previousX+velocity.x*dt;
    if(canStand(nextX,previousZ))standingEye.x=nextX;
    const nextZ=previousZ+velocity.y*dt;
    if(canStand(standingEye.x,nextZ))standingEye.z=nextZ;
    if(tour.stop && (standingEye.x!==previousX || standingEye.z!==previousZ)){
      tour.leaveStop();
      markStop(null);
    }
  }
  document.addEventListener('keyup',event=>heldKeys.delete(event.code));
  window.addEventListener('blur',resetMovement);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)resetMovement();});

  const stopButtons=[...document.querySelectorAll('[data-view]')];
  const stops=['book','desk','window','library'];
  let nextStop=0;
  function markStop(stop){
    for(const button of stopButtons)button.setAttribute('aria-pressed',String(button.dataset.view===stop));
    const nextButton=get('tour-next');
    nextButton.textContent=nextStop<stops.length?'Next stop':'Finish tour';
    nextButton.setAttribute('aria-label',nextStop<stops.length?'Walk to next stop':'Walk back to entrance');
  }
  function walkTo(stop,finish){
    if(!entered || travel || tour.moving || current)return;
    drag=null;
    resetMovement();
    document.body.classList.add('tour-moving');
    if(!tour.go(stop,camera,()=>{
      document.body.classList.remove('tour-moving');
      if(stops.includes(stop))nextStop=stops.indexOf(stop)+1;
      markStop(stop);
      finish?.();
    }))document.body.classList.remove('tour-moving');
  }
  function leaveRoom(){
    if(!entered || travel || tour.moving)return;
    if(tour.stop!=='entrance'){walkTo('entrance',leaveRoom);return;}
    drag=null;
    travel={start:performance.now(), orbit:0, exiting:true, yaw:viewYaw, pitch:viewPitch};
    document.body.classList.add('walking');
  }
  function finishTravel(exiting){
    travel=null;
    document.body.classList.remove('walking');
    if(!exiting){
      canvas.focus({preventScroll:true});
      return;
    }
    entered=false;
    tour.reset();standingEye.copy(roomEye);nextStop=0;markStop('entrance');
    pitch=viewPitch=homePitch;
    yaw=viewYaw=homeYaw;
    orbit=targetOrbit=0;
    document.body.classList.remove('entered');
    get('enter').hidden=false;
    get('enter').focus({preventScroll:true});
  }
  get('leave').onclick=leaveRoom;
  for(const button of stopButtons){
    button.onclick=()=>walkTo(button.dataset.view);
  }
  get('tour-next').onclick=()=>nextStop<stops.length?walkTo(stops[nextStop]):walkTo('entrance',leaveRoom);
  canvas.addEventListener('pointerdown',event=>{
    if(travel || tour.moving || current!==0 || !event.isPrimary || event.button!==0)return;
    suppressClick=false;
    drag={id:event.pointerId,x:event.clientX,y:event.clientY,yaw,pitch,orbit:targetOrbit};
  });
  document.addEventListener('pointermove',event=>{
    if(!drag || event.pointerId!==drag.id)return;
    const dx=event.clientX-drag.x,dy=event.clientY-drag.y;
    if(!suppressClick && Math.hypot(dx,dy)<6)return;
    if(!suppressClick)canvas.setPointerCapture(event.pointerId);
    suppressClick=true;
    if(entered){
      yaw=drag.yaw+dx*.005;
      pitch=THREE.MathUtils.clamp(drag.pitch+dy*.004,-1.25,1.25);
    }else{
      targetOrbit=THREE.MathUtils.clamp(drag.orbit-dx*.0024,-.37,.37);
    }
    canvas.style.cursor='grabbing';
  });
  document.addEventListener('keydown',event=>{
    if(event.ctrlKey || event.metaKey || event.altKey || event.isComposing ||
      event.target?.closest?.('input,textarea,select,[contenteditable]'))return;
    if(movementKeys.has(event.code)){
      if(!movementAvailable() || (event.repeat && !heldKeys.has(event.code)))return;
      event.preventDefault();
      heldKeys.add(event.code);
      return;
    }
    if(workDialog.open || computerDialog.open || current || travel || tour.moving)return;
    const direction=event.key==='ArrowLeft'?-1:event.key==='ArrowRight'?1:0;
    if(!direction)return;
    event.preventDefault();
    if(entered)yaw-=direction*.15;
    else targetOrbit=THREE.MathUtils.clamp(targetOrbit+direction*.09,-.37,.37);
  });
  function endDrag(event){
    if(drag?.id===event.pointerId){drag=null;canvas.style.cursor='grab';}
  }
  document.addEventListener('pointerup',endDrag);
  document.addEventListener('pointercancel',endDrag);
  document.addEventListener('click',event=>{
    if(suppressClick && event.detail){
      suppressClick=false;
      event.stopImmediatePropagation();
    }
  },true);
  canvas.addEventListener('pointermove',event=>{if(!drag)canvas.style.cursor=pick(event)?'pointer':!current?'grab':'';});
  function interact(event){
    const hit=pick(event);
    if(!hit)return;
    if(current){
      go(event.clientX<viewport.left+viewport.width/2 ? current-1 : current+1);
    }else if(hit.userData.flower){
      hit.userData.flower.plucked=true;
    }else if(hit===door){
      if(entered)leaveRoom();
      else enterRoom();
    }else if(hit.userData.toggle){
      hit.userData.toggle();
    }else if(curtains.includes(hit)){
      curtainButton.click();
    }else{
      go(1);
    }
  }
  canvas.addEventListener('click',interact);
  canvas.addEventListener('keydown',event=>{
    if(event.key!=='Enter' && event.key!==' ')return;
    event.preventDefault();
    interact({clientX:viewport.left+viewport.width/2,clientY:viewport.top+viewport.height/2});
  });

  renderer.shadowMap.autoUpdate=false;
  let nextShadow=0;
  let refillAt=0;
  function frame(now) {
    const dt=Math.min(.05,(now-last)/1000);
    for(const flower of flowers){
      if(!flower.plucked || flower.progress===1)continue;
      flower.progress=accessibility.matches?1:Math.min(1,flower.progress+dt/.95);
      const bend=THREE.MathUtils.smootherstep(flower.progress,0,.75);
      const drop=THREE.MathUtils.smootherstep(flower.progress,.18,1);
      flower.group.position.lerpVectors(flower.start,flower.rest,drop);
      flower.group.rotation.set(flower.restRotation.x*drop,0,flower.restRotation.z*bend);
    }
    if(flowers.every(flower=>flower.progress===1)){
      if(!refillAt)refillAt=now+1000;
      if(now>=refillAt){
        for(const flower of flowers){
          flower.group.position.copy(flower.start);
          flower.group.rotation.set(0,0,0);
          flower.progress=0;
          flower.plucked=false;
        }
        refillAt=0;
      }
    }
    last=now;
    if(!accessibility.matches) elapsed+=dt;
    breeze.value=elapsed;
    for(const {drawer,open,distance=.76} of drawers){
      const target=open?distance:0;
      drawer.position.z=accessibility.matches?target:THREE.MathUtils.damp(drawer.position.z,target,8,dt);
    }
    for(const {hinge,angle,open} of cabinetDoors){
      const target=open?angle:0;
      hinge.rotation.y=accessibility.matches?target:THREE.MathUtils.damp(hinge.rotation.y,target,8,dt);
    }
    for(const cord of pendantCords){
      cord.t=Math.min(1,cord.t+dt*2.4);
      cord.pull.position.y=cord.restY-(accessibility.matches?0:.11*Math.sin(Math.PI*cord.t));
    }
    animateFurniture(dt,accessibility.matches);
    nook.update(dt);
    deskLight.intensity=THREE.MathUtils.damp(deskLight.intensity,deskLampOn?5:0,14,dt);
    reflector.material.emissive.setRGB(.11,.074,.032).multiplyScalar(deskLight.intensity);
    fanSpeed=THREE.MathUtils.damp(fanSpeed,fanOn?2.8:0,2.1,dt);
    if(!accessibility.matches)fan.rotation.y+=dt*fanSpeed;
    vane.rotation.x=THREE.MathUtils.damp(vane.rotation.x,acOn?-.52:.04,4,dt);
    const smoothing=accessibility.matches?1:1-Math.exp(-dt*3.4);
    const reading=current>0;
    const roomFov=compact?69:57;
    const phase=travel ? (now-travel.start)/1000 : 0;
    const turn=travel?.exiting && !accessibility.matches ? .48 : 0;
    if(travel){
      const progress=accessibility.matches?1:THREE.MathUtils.clamp((phase-turn)/3.15,0,1);
      entryProgress=travel.exiting?1-progress:progress;
      orbit=travel.orbit;
      if(progress===1)finishTravel(travel.exiting);
    }else if(!entered){
      orbit=accessibility.matches?targetOrbit:THREE.MathUtils.damp(orbit,targetOrbit,9,dt);
    }

    // Hold the door clear until the camera has passed both the jamb and the leaf.
    const open=THREE.MathUtils.smootherstep(entryProgress,0,.28);
    const close=THREE.MathUtils.smootherstep(entryProgress,.90,1);
    doorHinge.rotation.y=open*(1-close)*Math.PI*.51;
    const walk=THREE.MathUtils.smootherstep(entryProgress,.27,.97);
    const align=THREE.MathUtils.smootherstep(entryProgress,0,.45);
    skylineClip.constant=THREE.MathUtils.lerp(10.3,14,walk);
    if(now>=nextDaylight){
      daylightLevel=updateDaylight(new Date());
      nextDaylight=now+15_000;
    }
    porchSun.intensity=THREE.MathUtils.lerp(.11,THREE.MathUtils.lerp(2.05,.58,walk),daylightLevel);
    ambient.intensity=THREE.MathUtils.lerp(.32,.65,daylightLevel);
    scene.environmentIntensity=THREE.MathUtils.lerp(.22,.52,daylightLevel);
    rear.visible=entered;
    gardenEnd.visible=entered;
    if(travel || !entered){
      resetMovement();
      destination.set(Math.sin(orbit)*entranceDistance*(1-align),
        THREE.MathUtils.lerp(entranceHeight+.42,roomEye.y,walk),
        THREE.MathUtils.lerp(entranceZ+Math.cos(orbit)*entranceDistance,roomEye.z,walk));
      aim.set(.35*walk,THREE.MathUtils.lerp(entranceHeight,1.86,walk),
        THREE.MathUtils.lerp(entranceZ,-2.3,walk));
      if(travel?.exiting && phase<turn){
        const t=THREE.MathUtils.smootherstep(phase,0,turn);
        const angle=travel.yaw+Math.atan2(Math.sin(homeYaw-travel.yaw),Math.cos(homeYaw-travel.yaw))*t;
        const tilt=THREE.MathUtils.lerp(travel.pitch,homePitch,t);
        aim.set(roomEye.x-8.21*Math.cos(tilt)*Math.sin(angle),
          roomEye.y+8.21*Math.sin(tilt),roomEye.z-8.21*Math.cos(tilt)*Math.cos(angle));
      }
    }else{
      viewPitch=accessibility.matches?pitch:THREE.MathUtils.damp(viewPitch,pitch,12,dt);
      viewYaw=accessibility.matches?yaw:THREE.MathUtils.damp(viewYaw,yaw,12,dt);
      moveVisitor(dt);
      destination.copy(standingEye);
      const horizontal=8.21*Math.cos(viewPitch);
      aim.set(destination.x-horizontal*Math.sin(viewYaw),
        destination.y+8.21*Math.sin(viewPitch),destination.z-horizontal*Math.cos(viewYaw));
    }
    const arrived=tour.update(now,accessibility.matches,destination,aim);
    if(arrived){
      standingEye.copy(destination);
      yaw=viewYaw=arrived.yaw;pitch=viewPitch=arrived.pitch;
    }
    camera.fov=THREE.MathUtils.lerp(43,roomFov,walk);
    camera.updateProjectionMatrix();
    camera.position.copy(destination);
    look.copy(aim);
    camera.lookAt(look);
    camera.updateMatrixWorld();
    arrived?.finish();
    const showTargets=entered && !travel && !tour.moving && !reading;
    for(const {button, rope, grip, pull, anchorY, length} of entranceCords){
      pull.distance = THREE.MathUtils.lerp(pull.distance,pull.target,Math.min(1,smoothing*3));
      rope.scale.y = 1+pull.distance/length;
      rope.position.y = anchorY-(length+pull.distance)/2;
      grip.position.y = anchorY-length-.052-pull.distance;
      placeTarget(button.id,grip.position.x,grip.position.y,grip.position.z+foyer.position.z,!entered && !reading);
    }
    placeTarget('monitor-projects',screen.position.x,screen.position.y,screen.position.z,showTargets && screen.material===screenLit);
    placeTarget('book-open',.61,1.52,.42,showTargets);
    placeTarget('fan-control',-6.67,2.062,3.10,showTargets);
    placeTarget('ac-control',remote.position.x,remote.position.y+.03,remote.position.z,showTargets);
    placeTarget('speaker',speakerX,1.55,speakerZ,showTargets);
    if(hologram.visible){
      portrait.uniforms.time.value=elapsed;
      projection.position.y=.83+Math.sin(elapsed*2)*.014;
      projection.rotation.y=Math.atan2(camera.position.x-speakerX,camera.position.z-speakerZ);
    }
    const indiaTime=new Date(Date.now()+330*60_000);
    const minutes=indiaTime.getUTCMinutes()+indiaTime.getUTCSeconds()/60;
    hourHand.rotation.z=-(indiaTime.getUTCHours()%12+minutes/60)*Math.PI/6;
    minuteHand.rotation.z=-minutes*Math.PI/30;
    hinge.rotation.z=THREE.MathUtils.lerp(hinge.rotation.z,reading?Math.PI:0,smoothing);

    dust.rotation.y=elapsed*.008;
    curtainProgress=THREE.MathUtils.lerp(curtainProgress,curtainsClosed?1:0,smoothing);
    sun.intensity=THREE.MathUtils.lerp(.035,1.65,daylightLevel)*(1-.83*curtainProgress);
    curtains.forEach((curtain,i)=>{
      curtain.position.x=THREE.MathUtils.lerp(i===0?-4.3:2.1,i===0?-2.48:.48,curtainProgress);
      curtain.scale.x=1+2.02*curtainProgress;
      const breeze=acOn?.018:.005;
      curtain.rotation.y=Math.sin(elapsed*.65+i)*breeze*(1-curtainProgress);
    });
    placeTarget('curtain-control',curtains[1].position.x,3.8,-6.42,showTargets);
    if(accessibility.matches) transition=0;
    else transition=Math.max(0,transition-dt*1.6);
    turning.visible=transition>0;
    turning.rotation.z=(1-transition)*Math.PI;
    if (turning.visible) {
      const curl=Math.sin(transition*Math.PI)*.23;
      for(let i=0;i<leafVertices.count;i++){
        const along=(leafVertices.getX(i)+1.035)/2.07;
        leafVertices.setZ(i,Math.sin(along*Math.PI)*curl);
      }
      leafVertices.needsUpdate=true;
      leaf.geometry.computeVertexNormals();
    }
    if(!reading && now>=nextShadow){
      renderer.shadowMap.needsUpdate=true;
      nextShadow=now+100;
    }
    if(reading){
      renderer.render(readingScene,readingCamera);
    }else{
      renderer.render(scene,camera);
    }
  }
  frame(last);
  renderer.setAnimationLoop(frame);
}

try {
  buildWorld();
  document.body.classList.add('ready');
} catch(error) {
  console.error(error);
  document.body.classList.add('no-webgl');
  get('scene-status').textContent='3D viewing is unavailable in this browser. The portfolio book is available to read.';
  canvas.setAttribute('aria-label','WebGL is unavailable in this browser.');
}
