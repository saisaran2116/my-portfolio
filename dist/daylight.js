import * as THREE from 'three';

export function daylight(scene, skyline, source) {
  const sky=document.createElement('canvas');
  sky.width=1024;sky.height=512;
  const city=document.createElement('canvas');
  city.width=1200;city.height=800;
  const cityMap=new THREE.CanvasTexture(city);
  cityMap.colorSpace=THREE.SRGBColorSpace;
  skyline.material.map=cityMap;
  skyline.visible=false;
  const photo=new Image();
  let skylinePixels, previous=-1;

  photo.onload=()=>{
    const ctx=city.getContext('2d',{willReadFrequently:true});
    ctx.drawImage(photo,0,0,city.width,city.height);
    skylinePixels=ctx.getImageData(0,0,city.width,city.height);
    skyline.visible=true;
    previous=-1;
    update(new Date());
  };
  photo.src=source;

  function paintSky(ctx,w,h,level,panorama){
    const gradient=ctx.createLinearGradient(0,0,0,h);
    const blend=(night,day)=>new THREE.Color(night).lerp(new THREE.Color(day),level).getStyle();
    gradient.addColorStop(0,blend('#090f24','#4985cf'));
    gradient.addColorStop(panorama?.50:1,blend('#2d4268','#c5e4f5'));
    if(panorama)gradient.addColorStop(1,blend('#161c28','#aab9ae'));
    ctx.fillStyle=gradient;ctx.fillRect(0,0,w,h);
    ctx.save();ctx.globalAlpha=(1-level)*.85;
    for(let i=0;i<180;i++){
      const x=((i*433.73)%997)/997*w;
      const y=((i*317.31)%991)/991*h*(panorama?.46:.58);
      ctx.fillStyle=i%13===0?'#edddc1':'#c3d9ef';
      ctx.fillRect(x,y,i%13===0?2:1,i%13===0?2:1);
    }
    ctx.fillStyle='#f0e5cb';
    ctx.beginPath();ctx.arc(w*.75,h*.24,h*.018,0,Math.PI*2);ctx.fill();ctx.restore();
  }

  function update(date){
    const hour=date.getHours()+date.getMinutes()/60;
    const light=THREE.MathUtils.clamp(Math.min(hour-6,19-hour),0,1);
    const level=Math.round(light*24)/24;
    if(previous===level)return light;
    previous=level;
    paintSky(sky.getContext('2d'),sky.width,sky.height,level,true);
    const oldSky=scene.background;
    const skyMap=new THREE.CanvasTexture(sky);
    skyMap.colorSpace=THREE.SRGBColorSpace;
    skyMap.mapping=THREE.EquirectangularReflectionMapping;
    skyMap.minFilter=THREE.LinearFilter;
    scene.background=skyMap;
    if(oldSky?.isTexture)oldSky.dispose();
    if(skylinePixels){
      const ctx=city.getContext('2d');
      paintSky(ctx,city.width,city.height,level,false);
      const image=ctx.getImageData(0,0,city.width,city.height);
      const base=skylinePixels.data;
      for(let i=0;i<base.length;i+=4){
        const y=i/4/city.width;
        const r=base[i],g=base[i+1],b=base[i+2];
        // The source sky is orange. Restrict the color key to the area above roof level.
        const skyWeight=y<city.height*.60 ? THREE.MathUtils.smoothstep(r,175,218)*
          THREE.MathUtils.smoothstep(r-g,9,27)*THREE.MathUtils.smoothstep(g-b,1,23) : 0;
        const brightness=.42+.58*level;
        image.data[i]=THREE.MathUtils.lerp(r*brightness,image.data[i],skyWeight);
        image.data[i+1]=THREE.MathUtils.lerp(g*brightness*(.92+.08*level),image.data[i+1],skyWeight);
        image.data[i+2]=THREE.MathUtils.lerp(b*(.57+.43*level),image.data[i+2],skyWeight);
      }
      ctx.putImageData(image,0,0);
      cityMap.needsUpdate=true;
    }
    return light;
  }
  update(new Date());
  return update;
}
