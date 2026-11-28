import {useEffect,useMemo,useRef,useState} from 'react';
import {Canvas,useFrame,useThree} from '@react-three/fiber';
import {ContactShadows,OrbitControls} from '@react-three/drei';

import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {CanvasTexture,DataTexture,DoubleSide,DynamicDrawUsage,ExtrudeGeometry,IcosahedronGeometry,MeshPhysicalMaterial,MeshStandardMaterial,Object3D,PCFShadowMap,RepeatWrapping,RGBAFormat,Shape,SRGBColorSpace,Vector3} from 'three';
import {capacity,createArchitecture,kinds} from './architecture';
import {copyPose,duration,pose,samplePose} from './mechanics';
const cameraSettings={position:[6,4.5,7],zoom:85,near:.1,far:70};
const rendererSettings={antialias:true,alpha:true,powerPreference:'high-performance'};
const shadowSettings={type:PCFShadowMap};
function limestone(){
 const size=128,data=new Uint8Array(size*size*4);
 for(let i=0;i<size*size;i++){const n=Math.sin(i*127.1)*43758.5453,v=170+(n-Math.floor(n))*70;data.set([v,v,v,255],i*4);}
 const t=new DataTexture(data,size,size,RGBAFormat);t.wrapS=t.wrapT=RepeatWrapping;t.repeat.set(3,3);t.needsUpdate=true;return t;
}
function archGeometry(){
 const s=new Shape();s.moveTo(-.5,0);s.lineTo(-.5,1);s.lineTo(.5,1);s.lineTo(.5,0);s.lineTo(.29,0);s.lineTo(.29,.48);
 s.absarc(0,.48,.29,0,Math.PI,false);s.lineTo(-.29,0);s.closePath();
 const g=new ExtrudeGeometry(s,{depth:1,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.012,bevelThickness:.012,curveSegments:24});g.translate(0,0,-.5);return g;
}
function textTexture(text,style){
 const doc=style==='document',screen=style==='screen',canvas=document.createElement('canvas');canvas.width=768;canvas.height=doc||screen?768:256;
 const ctx=canvas.getContext('2d'),lines=text.split('\n');
 ctx.fillStyle=screen?'#202d2a':doc?'#d5c5aa':'#ded8cb';ctx.fillRect(0,0,768,768);
 const ink=screen?'#dfcba1':'#171c19';ctx.fillStyle=ink;
 if(doc||screen){
  ctx.strokeStyle=screen?'#66796b':'#9c8965';ctx.lineWidth=2;ctx.strokeRect(30,30,708,708);
  ctx.font='19px monospace';ctx.fillText(screen?'CUBIQ / SYSTEM STUDY':'CUBIQ / PARTH SARTHI',62,75);
  ctx.fillStyle=ink;ctx.font='bold 36px sans-serif';ctx.fillText(lines[0],62,150,640);
  ctx.fillStyle=screen?'#a0b190':'#33737a';ctx.fillRect(62,184,70,5);
  lines.slice(1).forEach((l,i)=>{ctx.font='25px sans-serif';ctx.fillStyle=ink;ctx.fillText(l,62,255+i*70,640);});
  for(let j=0;j<5;j++){ctx.fillStyle=screen?'#3a5146':'#b5a58b';ctx.fillRect(62,520+j*26,300+(j%3)*90,5);}
  if(screen){for(let j=0;j<9;j++){ctx.fillStyle=j%3?'#82967c':'#ad765b';ctx.fillRect(470+j*22,680-(j%4)*15,12,22+(j%4)*15);}}
  ctx.fillStyle=ink;ctx.font='16px monospace';ctx.fillText(screen?'CONCEPTUAL DISPLAY / NOT LIVE TELEMETRY':'SPECIFICATION / SELECT TO READ',62,700);
 }else{
  ctx.clearRect(0,0,768,256);ctx.fillStyle=style==='selected'?'#ffcf89':'#353b30';ctx.font='500 138px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,384,128,720);
 }
 const texture=new CanvasTexture(canvas);texture.colorSpace=SRGBColorSpace;texture.anisotropy=4;return texture;
}
function Labels({items,progress,onAction}){
 const refs=useRef([]);
 const textures=useMemo(()=>items.map(i=>textTexture(i.text,i.style)),[items]);
 useEffect(()=>()=>textures.forEach(t=>t.dispose()),[textures]);
 useFrame(()=>{const t=Math.max(.0001,Math.min(1,(progress.current-.76)/.24));refs.current.forEach((mesh,i)=>{if(mesh){const l=items[i];mesh.scale.set(l.s[0]*t,l.s[1]*t,1);mesh.visible=t>.02;}});});
 return items.map((l,i)=><mesh key={i} ref={el=>refs.current[i]=el} position={l.p} rotation={[...l.r,'YXZ']} onClick={e=>{if(e.delta<6&&progress.current===1&&l.action){e.stopPropagation();onAction(l.action);}}}>
  <planeGeometry/><meshBasicMaterial map={textures[i]} transparent side={DoubleSide} depthWrite={false} polygonOffset polygonOffsetFactor={-2} toneMapped={false}/>
 </mesh>);
}
function Assembly({mode,inspect,skill,milestone,mobile,reduced,paused,instant,reset,onAction,onPhase,onHover}){
 const {gl,camera,size,invalidate}=useThree(),root=useRef(),meshes=useRef({}),progress=useRef(1),elapsed=useRef(duration),current=useRef({}),transitions=useRef({}),hover=useRef(null),hoverAmount=useRef(0),idleTime=useRef(0),phase=useRef('Ready'),dragging=useRef(false),cameraTo=useRef(new Vector3(6,4.5,7));
 const data=useMemo(()=>createArchitecture(mode,{inspect,skill,milestone,mobile}),[mode,inspect,skill,milestone,mobile]);
 const previousStructure=useRef(null);
 const dirty=useRef(true);
 const assets=useMemo(()=>{
  const noise=limestone(),rounded=new RoundedBoxGeometry(1,1,1,2,.022);
  return {noise,geometry:{stone:rounded,glass:rounded,glow:rounded,arch:archGeometry(),leaf:new IcosahedronGeometry(1,0),rod:rounded},material:{
   stone:new MeshStandardMaterial({color:'white',roughness:.91,metalness:0,bumpMap:noise,bumpScale:.018,roughnessMap:noise}),
   arch:new MeshStandardMaterial({color:'white',roughness:.9,bumpMap:noise,bumpScale:.012}),
   glass:new MeshPhysicalMaterial({color:'#c1cdc2',transparent:true,opacity:.23,roughness:.18,metalness:.05,depthWrite:false}),
   glow:new MeshStandardMaterial({color:'#ffd190',emissive:'#ffb45e',emissiveIntensity:1.7,roughness:.8,toneMapped:false}),
   leaf:new MeshStandardMaterial({color:'white',roughness:1,flatShading:true}),
   rod:new MeshStandardMaterial({color:'white',roughness:.65,metalness:.15}),
  },dummy:new Object3D()};
 },[]);
 useEffect(()=>()=>{assets.noise.dispose();new Set(Object.values(assets.geometry)).forEach(g=>g.dispose());Object.values(assets.material).forEach(m=>m.dispose());},[assets]);
 useEffect(()=>{
  dirty.current=true;
  for(const kind of kinds){
   const dest=data.parts[kind],prev=current.current[kind]??[],count=Math.max(dest.length,prev.length);
   if(count>capacity[kind])throw new Error('Architectural capacity exceeded: '+kind);
   transitions.current[kind]=Array.from({length:count},(_,i)=>({from:copyPose(prev[i]??pose(null,i)),to:pose(dest[i],i)}));
   current.current[kind]=Array.from({length:count},(_,i)=>copyPose(prev[i]??pose(null,i)));
   if(meshes.current[kind]){meshes.current[kind].count=count;meshes.current[kind].instanceMatrix.setUsage(DynamicDrawUsage);}
  }
  const structure=mode+'/'+inspect,animate=previousStructure.current!==null&&previousStructure.current!==structure&&!reduced&&!instant;
  previousStructure.current=structure;
  elapsed.current=animate?0:duration;progress.current=animate?0:1;hover.current=null;
  cameraTo.current.set(mode==='resume'?4.5:6,mode==='resume'?7.3:mode==='journey'?4.3:4.5,7);
  if(reduced||instant){camera.position.copy(cameraTo.current);camera.lookAt(0,0,0);}invalidate();
 },[data,reduced,instant,camera,invalidate,mode,inspect]);
 useEffect(()=>{camera.position.copy(cameraTo.current);camera.lookAt(0,0,0);if(root.current)root.current.rotation.set(0,0,0);invalidate();},[reset,camera,invalidate]);
 useEffect(()=>{camera.zoom=Math.min(mobile?59:99,size.width/(mode==='about'?7.6:mode==='home'?5.9:8.2),size.height/(mode==='journey'?8.0:6.3));camera.updateProjectionMatrix();invalidate();},[camera,size.width,size.height,mode,mobile,invalidate]);
 useEffect(()=>{const el=gl.domElement,start=()=>{dragging.current=true;},end=()=>{dragging.current=false;};el.addEventListener('pointerdown',start);window.addEventListener('pointerup',end);return()=>{el.removeEventListener('pointerdown',start);window.removeEventListener('pointerup',end);};},[gl]);
 useFrame((_,delta)=>{
  const dt=Math.min(delta,.12);elapsed.current=Math.min(duration,elapsed.current+dt);progress.current=elapsed.current/duration;
  const active=progress.current<1,t=progress.current,next=t<.14?'Aligning':t<.3?'Unlocking':t<.70?'Reconfiguring':t<1?'Assembling':'Ready';
  if(next!==phase.current){phase.current=next;onPhase(next);}
  if(active&&!reduced&&!dragging.current){camera.position.lerp(cameraTo.current,1-Math.exp(-dt*3));camera.lookAt(0,0,0);}
  const targetHover=hover.current?1:0;hoverAmount.current+=(targetHover-hoverAmount.current)*(1-Math.exp(-dt*12));
  if(active||dirty.current||hover.current||hoverAmount.current>.002)for(const kind of kinds){
   const mesh=meshes.current[kind],list=transitions.current[kind]??[];if(!mesh)continue;
   for(let i=0;i<list.length;i++){
    const out=current.current[kind][i],{from,to}=list[i];samplePose(out,from,to,t,i);
    assets.dummy.position.copy(out.position);assets.dummy.quaternion.copy(out.quaternion);assets.dummy.scale.copy(out.scale);
    if(t===1&&hover.current?.kind===kind&&hover.current.index===i){const push=hoverAmount.current*.07;assets.dummy.position.z+=push;assets.dummy.position.y+=push*.25;}
    assets.dummy.updateMatrix();mesh.setMatrixAt(i,assets.dummy.matrix);mesh.setColorAt(i,out.color);
   }
   mesh.count=t===1?data.parts[kind].length:list.length;
   mesh.instanceMatrix.needsUpdate=true;if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true;mesh.computeBoundingSphere();
  }
  dirty.current=active;
  if(root.current){idleTime.current+=dt;const idle=mode==='home'&&!paused&&!reduced&&!active&&!dragging.current;root.current.rotation.y=idle?Math.sin(idleTime.current*.35)*.025:root.current.rotation.y*.85;}
  gl.domElement.dataset.phase=next;gl.domElement.dataset.progress=String(t);gl.domElement.dataset.parts=String(Object.values(data.parts).reduce((n,a)=>n+a.length,0));
  if(active||(mode==='home'&&!paused&&!reduced)||Math.abs(targetHover-hoverAmount.current)>.002)invalidate();
 });
 function pointer(kind,e){const item=data.parts[kind][e.instanceId];if(progress.current<1||!item?.action)return;e.stopPropagation();hover.current={kind,index:e.instanceId};gl.domElement.style.cursor='pointer';onHover(item.action);invalidate();}
 return <group ref={root}>
  {kinds.map(kind=><instancedMesh key={kind} ref={el=>{meshes.current[kind]=el;}} args={[assets.geometry[kind],assets.material[kind],capacity[kind]]} frustumCulled={false} castShadow={kind!=='glass'&&kind!=='glow'} receiveShadow={kind!=='glass'} onPointerMove={e=>pointer(kind,e)} onPointerOut={()=>{hover.current=null;gl.domElement.style.cursor='grab';onHover(null);invalidate();}} onClick={e=>{const a=data.parts[kind][e.instanceId]?.action;if(e.delta<6&&progress.current===1&&a){e.stopPropagation();onAction(a);}}}/>)}
  <Labels items={data.labels} progress={progress} onAction={onAction}/>
 </group>;
}
function Adaptive({onLow}){
 const sample=useRef({frames:0,time:0,done:false});
 useFrame((_,dt)=>{const s=sample.current;if(s.done)return;s.frames++;if(s.frames>4)s.time+=Math.min(dt,.5);if(s.frames===24){s.done=true;if(s.time/20>1/26)onLow();}});return null;
}
function Metrics(){
 const {gl}=useThree(),history=useRef([]);
 useEffect(()=>{gl.info.autoReset=false;return()=>{gl.info.autoReset=true;};},[gl]);
 useFrame((_,dt)=>{
  // Keep the studio background transparent between frames.

  gl.setClearAlpha(0);
  gl.autoClear=true;
  if(gl.info.render.calls){gl.domElement.dataset.calls=String(gl.info.render.calls);gl.domElement.dataset.triangles=String(gl.info.render.triangles);}
  if(dt>0&&dt<.25){history.current.push(dt);if(history.current.length>90)history.current.shift();gl.domElement.dataset.fps=(history.current.length/history.current.reduce((a,b)=>a+b,0)).toFixed(1);}
  gl.info.reset();
 },-100);
 return null;
}
export default function Scene(props){
 const [low,setLow]=useState(props.mobile),[lost,setLost]=useState(false),quality=props.mobile||low;
 return <><Canvas frameloop="demand" shadows={shadowSettings} dpr={quality?1:[1,1.4]} orthographic camera={cameraSettings} gl={rendererSettings} onCreated={({gl})=>{
  gl.domElement.setAttribute('aria-label','Interactive architectural model');gl.domElement.setAttribute('role','img');
  gl.domElement.addEventListener('webglcontextlost',()=>setLost(true));gl.domElement.addEventListener('webglcontextrestored',()=>setLost(false));
 }}>
  <ambientLight intensity={.6}/><hemisphereLight args={['#fff7e8','#8e8a7d',1.0]}/>
  <directionalLight position={[-3,8,5]} color="#fff5e7" intensity={2.4} shadow-mapSize={quality?[1024,1024]:[2048,2048]} shadow-camera-left={-7} shadow-camera-right={7} shadow-camera-top={7} shadow-camera-bottom={-7} shadow-radius={4} shadow-normalBias={.025} shadow-bias={-.0001}/>
  <directionalLight position={[5,3,-3]} color="#d6ded8" intensity={1.1}/>
  <Assembly {...props}/>
  <Metrics/>

  <ContactShadows position={[0,-1.83,0]} opacity={.45} scale={18} blur={2.5} far={9} resolution={quality?256:512} color="#514c40"/>

  <Adaptive onLow={()=>setLow(true)}/>
  <OrbitControls makeDefault enablePan={false} enableZoom minZoom={30} maxZoom={155} minPolarAngle={.2} maxPolarAngle={Math.PI/2.04} enableDamping dampingFactor={.10} rotateSpeed={.65} zoomSpeed={.6}/>
 </Canvas>{lost?<div className="webgl-notice" role="status">Graphics resources were interrupted. Reload to restore the model; all portfolio content remains available below.</div>:null}</>;
}
