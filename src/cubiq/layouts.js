export const palette = ['#d9d5ca','#a86e52','#8b9276','#b9b9af'];
// Every form has the same 27 identities. Changes interpolate from current positions.
export function layout(mode) {
 return Array.from({length:27},(_,i)=>{
  const x=i%3-1, z=Math.floor(i/3)%3-1, y=Math.floor(i/9)-1;
  let p=[x*1.03,y*1.03,z*1.03], s=[.97,.97,.97], r=[0,0,0], c=i===20?1:i===6?2:0;
  if(mode==='projects'){p=[x*1.6,(y+1)*.65-1,z*1.6];s=[1.05,.62+(i%3)*.12,1.05];c=(i%9)%5===0?1:(i%9)%5===1?2:0;}
  if(mode==='skills'){p=[x*1.65,y*1.5,z*1.65];s=[.46,.46,.46];c=Math.floor(i/9)%3;}
  if(mode==='journey'){const k=i%9;p=[(k-4)*.55,k*.34-1.35,(Math.floor(i/9)-1)*.8];s=[.53,.32,.77];c=k===8?1:0;}
  if(mode==='about'){p=[x*1.55,y*1.55,z*1.55];s=i===13?[.95,.95,.95]:[.7,.7,.7];c=i===13?1:0;r=[0,0,i===13?Math.PI/4:0];}
  if(mode==='resume'){p=[x*1.12,-.5+(i%3===0?.06:0),(Math.floor(i/3)-4)*.48];s=[1.08,.12,.44];c=i%3===0?2:0;}
  if(mode==='contact'){const k=i%9;p=k<4?[-1.65,k*.72-1.2,z*.55]:k<8?[1.65,(k-4)*.72-1.2,z*.55]:[0,1.68,z*.55];s=k===8?[3.85,.5,.52]:[.6,.68,.52];c=k===8?1:0;}
  if(mode==='staynest'){p=[x*1.05,(y+1)*.8-1,z*1.05];s=[1,.76,1];if(y===1){p[1]=1.25+(x===0?.5:0);s=[1.14,.22,1.13];r[2]=-x*.46;c=2;}}
  if(mode==='volt'){if(i<9){p=[x*1.05,-1.1,z*.8];s=[1,.24,.76];}else if(i<18){p=[x*.6,(Math.floor((i-9)/3)-1)*.5-.2,0];s=[.57,.48,.5];}else{p=[x*.83,(Math.floor((i-18)/3)-1)*.55+1,.08];s=[.8,.52,.3];c=2;}}
  if(mode==='gigmatch'){if(i<18){const k=i%9;p=[i<9?-1.5:1.5,Math.floor(k/3)*.8-1,(k%3-1)*.7];s=[.9,.76,.66];c=i<9?0:2;}else{p=[(i%3-1)*.8,.65,(Math.floor((i-18)/3)-1)*.68];s=[.77,.18,.65];c=1;}}
  if(mode==='rag'){p=[x*1.25,y*1.12,z*.7];s=[.95,.85,.35];c=(i%4===0)?2:0;if(i%3===0){s=[3.6,.13,.65];p=[0,y*1.12-.5,z*.7];c=3;}}
  if(mode==='vigil'){if(i<9){p=[x*1.1,-.5,z*.85];s=[1.06,.2,.8];}else if(i<18){p=[x*1.1,(Math.floor((i-9)/3))* .45+.1,-.85];s=[1.02,.41,.17];c=2;}else{p=[x*1.1,-1.1,z*.7];s=[.22,1,.22];c=3;}}
  return {p,s,r,c};
 });
}
