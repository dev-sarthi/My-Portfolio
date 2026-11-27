import {useEffect,useMemo,useRef} from 'react';
import {Canvas,useFrame,useThree} from '@react-three/fiber';
import {OrbitControls,ContactShadows,Line} from '@react-three/drei';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {Color} from 'three';
import {layout,palette} from './layouts';
function Modules({mode,onSelect,instant,reset}) {
 const refs=useRef([]), {invalidate,camera,size}=useThree();
 const geometry=useMemo(()=>new RoundedBoxGeometry(1,1,1,2,.035),[]);
 const targets=useMemo(()=>layout(mode).map(b=>({...b,color:new Color(palette[b.c])})),[mode]);
 useEffect(()=>{invalidate();},[mode,instant,invalidate]);
 useEffect(()=>{camera.zoom=Math.min(67,size.width/8.2);camera.updateProjectionMatrix();invalidate();},[camera,size.width,invalidate]);
 useEffect(()=>{camera.position.set(6,4.7,7);camera.lookAt(0,0,0);invalidate();},[reset,camera,invalidate]);
 useEffect(()=>()=>geometry.dispose(),[geometry]);
 useFrame((_,delta)=>{
  let moving=false;
  refs.current.forEach((mesh,i)=>{
   if(!mesh)return;
   const b=targets[i], t=instant?1:1-Math.exp(-Math.min(delta,.05)*6);
   ['x','y','z'].forEach((axis,j)=>{
    mesh.position[axis]+=(b.p[j]-mesh.position[axis])*t;
    mesh.scale[axis]+=(b.s[j]-mesh.scale[axis])*t;
    mesh.rotation[axis]+=(b.r[j]-mesh.rotation[axis])*t;
    if(Math.abs(b.p[j]-mesh.position[axis])+Math.abs(b.s[j]-mesh.scale[axis])+Math.abs(b.r[j]-mesh.rotation[axis])>.001)moving=true;
   });
   mesh.material.color.lerp(b.color,t);
  });
  if(moving)invalidate();
 });
 return <group>{targets.map((_,i)=><mesh key={i} ref={el=>refs.current[i]=el} geometry={geometry} onClick={e=>{if(mode==='projects'&&e.delta<5){e.stopPropagation();onSelect((i%9)%5);}}}><meshStandardMaterial color={palette[0]} roughness={.94} metalness={0}/></mesh>)}
 {mode==='skills'&&Array.from({length:9},(_,i)=><Line key={i} points={[[(i%3-1)*1.65,-1.5,(Math.floor(i/3)-1)*1.65],[(i%3-1)*1.65,1.5,(Math.floor(i/3)-1)*1.65]]} color="#939885" lineWidth={1}/>)}</group>;
}
export default function Scene({mode,onSelect,instant,reset}) {
 return <Canvas frameloop="demand" dpr={[1,1.5]} orthographic camera={{position:[6,4.7,7],zoom:67,near:.1,far:60}} gl={{antialias:true,alpha:true,powerPreference:'low-power'}} onCreated={({gl})=>{gl.domElement.setAttribute('aria-hidden','true');}}>
  <ambientLight intensity={1.8}/><directionalLight position={[4,8,5]} intensity={3}/><directionalLight position={[-5,2,-3]} intensity={.7}/>
  <Modules mode={mode} onSelect={onSelect} instant={instant} reset={reset}/>
  <ContactShadows position={[0,-2.25,0]} opacity={.24} scale={12} blur={2.8} far={6} resolution={256} frames={Infinity}/>
  <OrbitControls key={reset} makeDefault enableZoom={false} enablePan={false} minPolarAngle={.3} maxPolarAngle={Math.PI/2.1} enableDamping dampingFactor={.12}/>
 </Canvas>;
}
