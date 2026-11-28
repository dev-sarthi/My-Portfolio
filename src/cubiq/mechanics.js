import {Color,Euler,Quaternion,Vector3} from 'three';
export const duration=2.35;
const smooth=t=>{t=Math.min(1,Math.max(0,t));return t*t*(3-2*t);};
export function pose(part,index=0){
 return {position:new Vector3(...(part?.p??[(index%3-1)*.25,0,0])),scale:new Vector3(...(part?.s??[.0001,.0001,.0001])),quaternion:new Quaternion().setFromEuler(new Euler(...(part?.r??[0,0,0]),'YXZ')),color:new Color(part?.c??'#e7e0d3'),action:part?.action??null};
}
export function copyPose(p){return {position:p.position.clone(),scale:p.scale.clone(),quaternion:p.quaternion.clone(),color:p.color.clone(),action:p.action};}
// Re-entrant: navigation begins from the last displayed geometry, not a cached endpoint.
export function samplePose(out,from,to,time,index){
 const t=Math.min(1,Math.max(0,(time-(index%11)*.007)/.925));
 const unlock=smooth(t/.18),travel=smooth((t-.18)/.63),settle=smooth((t-.78)/.22);
 const nx=from.position.x||Math.sin(index*2.4)*.35,nz=from.position.z||Math.cos(index*2.4)*.35;
 const spread=(1-travel)*unlock*.22;
 out.position.copy(from.position).lerp(to.position,travel);
 out.position.x+=nx*spread;out.position.z+=nz*spread;
 out.position.y+=Math.sin(travel*Math.PI)*(.24+(index%5)*.035)*(1-settle);
 out.quaternion.copy(from.quaternion).slerp(to.quaternion,smooth((t-.20)/.63));
 const emerging=from.scale.length()<.01;
 out.scale.copy(from.scale).lerp(to.scale,smooth((t-(emerging?.40:.20))/(emerging?.53:.65)));
 out.color.copy(from.color).lerp(to.color,travel);
 if(time>=1){out.position.copy(to.position);out.scale.copy(to.scale);out.quaternion.copy(to.quaternion);out.color.copy(to.color);}
 return out;
}
