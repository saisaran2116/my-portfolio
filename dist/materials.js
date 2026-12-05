import * as THREE from 'three';

// Deterministic, seamless material detail; no network asset dependencies.
export function walnutTexture() {
  const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=512;
  const ctx=canvas.getContext('2d');const pixels=ctx.createImageData(1024,512);
  let seed=37;
  for(let y=0;y<512;y++)for(let x=0;x<1024;x++){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    const u=x/1024*Math.PI*2,v=y/512*Math.PI*2;
    const flow=v+ .025*Math.sin(u*2)+.013*Math.sin(u*5+v*3);
    const fine=Math.sin(flow*153)*1.5+Math.sin(flow*71+Math.sin(u)*.9)*2.2;
    const broad=Math.sin(flow*9+Math.sin(u)*.5)*5+Math.sin(flow*23)*2;
    const pore=Math.pow(Math.abs(Math.sin(flow*217)),22)*-7;
    const value=broad+fine+pore+(seed/4294967296-.5)*4;
    const i=(y*1024+x)*4;pixels.data[i]=103+value;pixels.data[i+1]=70+value*.75;pixels.data[i+2]=47+value*.5;pixels.data[i+3]=255;
  }
  ctx.putImageData(pixels,0,0);
  const map=new THREE.CanvasTexture(canvas);map.colorSpace=THREE.SRGBColorSpace;
  map.wrapS=map.wrapT=THREE.RepeatWrapping;return map;
}

export function contactTexture() {
  const canvas=document.createElement('canvas');canvas.width=canvas.height=128;
  const ctx=canvas.getContext('2d');const gradient=ctx.createRadialGradient(64,64,8,64,64,64);
  gradient.addColorStop(0,'rgba(20,17,12,.43)');gradient.addColorStop(.45,'rgba(20,17,12,.26)');gradient.addColorStop(1,'rgba(20,17,12,0)');
  ctx.fillStyle=gradient;ctx.fillRect(0,0,128,128);return new THREE.CanvasTexture(canvas);
}

export function desktopTexture() {
  const canvas=document.createElement('canvas');
  canvas.width=1024;canvas.height=580;
  const ctx=canvas.getContext('2d');
  const map=new THREE.CanvasTexture(canvas);
  map.colorSpace=THREE.SRGBColorSpace;
  function draw(photo){
    ctx.fillStyle='#395664';ctx.fillRect(0,0,1024,580);
    if(photo){
      const scale=Math.max(1024/photo.width,580/photo.height);
      const w=photo.width*scale,h=photo.height*scale;
      ctx.drawImage(photo,(1024-w)/2,(580-h)/2,w,h);
    }
    map.needsUpdate=true;
  }
  draw();
  const wallpaper=new Image();wallpaper.onload=()=>draw(wallpaper);
  wallpaper.src='./assets/mountains-print.jpg';
  return map;
}

// Pencil studies pinned in the workroom: plan on the left, elevations on the right.
export function studioDrawings(){
  const sheet=document.createElement('canvas');
  sheet.width=1200;sheet.height=800;
  const ctx=sheet.getContext('2d');
  ctx.fillStyle='#d3be9b';ctx.fillRect(0,0,1200,800);
  function drawing(x,y,w,h,angle,plan){
    ctx.save();ctx.translate(x,y);ctx.rotate(angle);
    ctx.shadowBlur=12;ctx.shadowOffsetY=6;ctx.shadowColor='#61564860';
    ctx.fillStyle='#f5f0e6';ctx.fillRect(0,0,w,h);ctx.shadowColor='transparent';
    ctx.strokeStyle='#99948a';ctx.lineWidth=1;
    for(let i=28;i<w-16;i+=27){ctx.beginPath();ctx.moveTo(i,24);ctx.lineTo(i,h-25);ctx.stroke();}
    ctx.strokeStyle='#6a695e';ctx.lineWidth=3;
    if(plan){
      ctx.strokeRect(58,92,w-115,h-208);
      ctx.strokeRect(67,101,w-133,h-226);
      ctx.strokeRect(134,218,195,96);
      ctx.strokeRect(145,227,172,77);
      ctx.strokeRect(78,125,42,175);
      for(let i=0;i<8;i++)ctx.strokeRect(w-141,130+i*37,62,36);
      ctx.beginPath();ctx.arc(69,h-122,90,-Math.PI/2,0);ctx.lineTo(69,h-122);ctx.stroke();
    }else{
      ctx.strokeRect(40,49,w-80,h-97);
      for(let i=0;i<4;i++)ctx.strokeRect(52+i*(w-96)/4,62,(w-96)/4-4,h-124);
      ctx.beginPath();ctx.moveTo(21,h-43);ctx.lineTo(w-19,h-43);ctx.stroke();
    }
    ctx.fillStyle='#928978';ctx.beginPath();ctx.arc(w/2,13,6,0,Math.PI*2);ctx.fill();ctx.restore();
  }
  drawing(56,98,542,604,-.038,true);
  drawing(666,78,433,310,.035,false);
  drawing(640,437,465,278,-.028,false);
  const map=new THREE.CanvasTexture(sheet);map.colorSpace=THREE.SRGBColorSpace;
  return map;
}

// A natural flatweave with dyed bands at each selvage.
export function wovenRunner() {
  const canvas=document.createElement('canvas');
  canvas.width=1024;canvas.height=512;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle='#c7b696';ctx.fillRect(0,0,1024,512);
  for(const [offset,width,color] of [[15,4,'#655f4c'],[30,9,'#85765e'],[46,3,'#f1e2c4'],[54,24,'#976e53'],[85,4,'#655f4c']]){
    ctx.fillStyle=color;
    ctx.fillRect(offset,0,width,512);ctx.fillRect(1024-offset-width,0,width,512);
  }
  for(let y=0;y<512;y+=3){
    ctx.fillStyle=y%2?'#fff2d61c':'#24160c2b';ctx.fillRect(0,y,1024,1);
  }
  ctx.fillStyle='#20120b18';
  for(let x=0;x<1024;x+=3)ctx.fillRect(x,0,1,512);
  const map=new THREE.CanvasTexture(canvas);map.colorSpace=THREE.SRGBColorSpace;
  return map;
}
