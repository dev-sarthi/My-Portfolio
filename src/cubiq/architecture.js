/**
 * Procedural architectural kit. All coordinates are metres in model space.
 * Stable type/slot identities are reused by the mechanical assembly engine.
 * No reference-image textures, generated object images, or baked model renders.
 */
export const C={chalk:'#e7e0d3',light:'#f4f0e7',stone:'#ada89b',olive:'#747b60',clay:'#a56c4c',dark:'#383b33',brass:'#9c8965',soil:'#545344',leaf:'#72764a',lightLeaf:'#929268',glass:'#a2b2ac',glow:'#ffcf89'};
export const kinds=['stone','glass','glow','arch','leaf','rod'];
export const capacity={stone:1300,glass:160,glow:200,arch:24,leaf:500,rod:300};
export const techs=['React','Node.js','MongoDB','Python','FastAPI','LangChain','EJS','JWT'];
export const related={React:['Node.js','FastAPI','JWT'], 'Node.js':['React','MongoDB','EJS','JWT'],MongoDB:['Node.js','JWT'],Python:['FastAPI','LangChain'],FastAPI:['Python','React'],LangChain:['Python','FastAPI'],EJS:['Node.js','MongoDB'],JWT:['React','Node.js','MongoDB']};
const sin=n=>{const f=Math.sin(n*127.1+311.7)*43758.5453;return f-Math.floor(f);};
export function createArchitecture(mode,{inspect=false,skill='React',milestone=0,mobile=false}={}){
 const parts=Object.fromEntries(kinds.map(k=>[k,[]])),labels=[],hotspots=[];
 let action=null;
 function add(kind,p,s,c=C.chalk,r=[0,0,0],a=action){parts[kind].push({p,s,c,r,action:a});}
 const box=(p,s,c=C.chalk,r,a)=>add('stone',p,s,c,r,a);
 const glass=(p,s,r)=>add('glass',p,s,C.glass,r);
 const glow=(p,s,r,a)=>add('glow',p,s,C.glow,r,a);
 function label(text,p,s=[.8,.25],r=[0,0,0],style='engrave',a=action){labels.push({text,p,s:[...s,1],r,style,action:a});}
 function line(a,b,width=.025,c=C.brass,lit=false){
  const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],len=Math.hypot(dx,dy,dz);
  // Segments use box geometry, with local Y along the segment.
  const yaw=Math.atan2(dx,dz),pitch=Math.acos(dy/len);
  add(lit?'glow':'rod',a.map((v,i)=>(v+b[i])/2),[width,len,width],c,[pitch,yaw,0]);
 }
 function frame(x,y,z,w,h,d=.05,c=C.brass){
  box([x-w/2,y,z],[d,h,d],c);box([x+w/2,y,z],[d,h,d],c);
  box([x,y+h/2,z],[w+d,d,d],c);box([x,y-h/2,z],[w+d,d,d],c);
 }
 function base(w=5.6,d=4.6){
  for(let x=0;x<5;x++)for(let z=0;z<4;z++)box([(x-2)*w/5,-1.65,(z-1.5)*d/4],[w/5-.014,.26,d/4-.014],(x+z)%5===0?C.stone:C.chalk);
  box([0,-1.805,0],[w-.05,.055,d-.05],C.dark);
 }
 function plant(x,y,z,scale=.65,seed=1){
  box([x,y+.06,z],[scale*.65,.12,scale*.65],C.stone);
  box([x,y+.125,z],[scale*.58,.025,scale*.58],C.soil);
  const trunk=[x,y+.15,z],top=[x,y+scale*1.22,z];
  line(trunk,top,.035,C.brass);
  const count=mobile?15:27;
  for(let j=0;j<5;j++){
   const a=j*2.4+seed, end=[x+Math.cos(a)*scale*.34,y+scale*(.8+j*.09),z+Math.sin(a)*scale*.34];
   line([x,y+scale*.6,z],end,.018,C.brass);
  }
  for(let j=0;j<count;j++){
   const a=j*2.399+seed,rad=Math.sqrt(sin(j+seed))*scale*.44;
   add('leaf',[x+Math.cos(a)*rad,y+scale*(.9+sin(j*3+seed)*.42),z+Math.sin(a)*rad],[scale*.16,scale*.10,scale*.14],j%3?C.leaf:C.lightLeaf,[sin(j),a,0]);
  }
 }
 function stairs(x,y,z,w=1.1,n=7,rise=.15,run=.24,axis='z',lit=true){
  for(let j=0;j<n;j++){
   const p=axis==='z'?[x,y+rise*(j+.5),z-j*run]:[x+j*run,y+rise*(j+.5),z];
   const s=axis==='z'?[w,rise,.25]:[.25,rise,w];
   box(p,s,j%3?C.chalk:C.light);
   if(lit)glow([p[0],p[1]+rise*.43,p[2]+(axis==='z'?.122:0)],axis==='z'?[w*.92,.012,.015]:[.015,.012,w*.92]);
  }
 }
 function arch(x,y,z,w=1.2,h=1.9,d=.35){
  add('arch',[x,y,z],[w,h,d],C.chalk);
  // The arch profile is genuinely perforated, with a recessed amber inner rim.
  add('arch',[x,y+.025,z-.055],[w*.82,h*.94,d*.55],C.brass);
 }
 function pavilion(x,y,z,w=1.5,h=1.2,d=1.2,floors=1,name='',roof=true){
  const start=parts.stone.length;
  for(let f=0;f<floors;f++){
   const yy=y+f*h;
   box([x,yy,z],[w+.14,.13,d+.14],C.light);
   box([x,yy+h*.5,z-d*.47],[w,h,.1],f%2?C.stone:C.chalk);
   box([x-w*.46,yy+h*.48,z],[.1,h,d],C.chalk);
   // Transparent glass, deep mullions, visible furniture and ceiling.
   glass([x,yy+h*.49,z+d*.45],[w*.88,h*.83,.024]);
   glass([x+w*.45,yy+h*.49,z],[.024,h*.83,d*.88]);
   for(let m=0;m<4;m++){
    const xx=x+(m/3-.5)*w*.91;
    box([xx,yy+h*.5,z+d*.48],[.035,h*.95,.052],C.brass);
   }
   for(let m=0;m<3;m++)box([x+w*.48,yy+h*.5,z+(m/2-.5)*d*.91],[.04,h*.95,.035],C.brass);
   glow([x,yy+h-.10,z+d*.38],[w*.88,.024,.035]);
   box([x,yy+.38,z],[w*.45,.06,d*.30],C.olive);
   for(const side of [-1,1]){
    box([x+side*w*.16,yy+.18,z],[.035,.35,.035],C.brass);
    box([x+side*w*.28,yy+.23,z+.23],[.2,.09,.2],C.clay);
   }
   box([x,yy+.12,z-d*.28],[w*.7,.1,.2],C.stone);
  }
  const roofY=y+floors*h;
  if(roof){
   box([x,roofY,z],[w+.18,.18,d+.18],C.light);
   box([x,roofY+.11,z],[w*.65,.04,d*.60],C.olive);
   for(const side of [-1,1])box([x+side*w*.46,roofY+.16,z],[.07,.2,d*.91],C.chalk);
  }
  if(name)label(name,[x,y+.14,z+d*.51],[w*.82,.16]);
  return start;
 }
 function terrace(x,y,z,w=1.6,d=.65){
  box([x,y,z],[w,.11,d],C.chalk);
  glass([x,y+.28,z+d/2],[w-.08,.48,.025]);
  for(const side of [-1,1])box([x+side*w*.48,y+.27,z+d/2],[.025,.52,.03],C.brass);
  box([x,y+.53,z+d/2],[w,.025,.035],C.brass);
 }
 function core(open=false){
  // A nonuniform facade tessellation, with genuine negative space at its joints.
  const cuts=[-1.52,-.57,.18,1.52],rows=[-1.52,-.60,.52,1.52];
  for(let face=0;face<6;face++){
   for(let row=0;row<3;row++)for(let col=0;col<3;col++){
    const cut=(face===2&&row===1)?[-1.52,-.25,1.52,1.52]:row===2?[-1.52,-.57,.88,1.52]:row===0?[-1.52,-.3,.65,1.52]:cuts;
    if(cut[col+1]===cut[col])continue;
    if(open&&(face===0||face===3)&&row===1&&col===1)continue;
    const u=(cut[col]+cut[col+1])/2,v=(rows[row]+rows[row+1])/2;
    const w=cut[col+1]-cut[col]-.025,h=rows[row+1]-rows[row]-.025;
    const depth=.17+sin(face*23+row*4+col)*.09,offset=open?.85:0;
    let p,s,rot=[0,0,0],c=C.chalk;
    const id=face*9+row*3+col;
    if(id===7||id===36)c=C.olive;if(id===17||id===43||id===3)c=C.clay;
    if(face<2){p=[u,v,(face===0?1:-1)*(1.45+offset)];s=[w,h,depth];}
    else if(face<4){p=[(face===2?1:-1)*(1.45+offset),v,u];s=[depth,h,w];}
    else {p=[u,(face===4?1:-1)*(1.45+offset),v];s=[w,depth,h];}
    if(open){p[0]+=face===2?.25:face===3?-.25:0;rot[1]=face<4?(face%2?.12:-.12):0;}
    action=open?'about:'+id%3:'module:'+id;
    box(p,s,c,rot);
    // Inset panel on selected broad modules, bordered by mechanical reveals.
    if(face===0&&(row+col)%2===0){
     box([p[0],p[1],p[2]+depth*.51],[w*.76,h*.74,.012],c===C.chalk?C.light:c);
     for(const side of [-1,1])box([p[0]+side*w*.37,p[1]-h*.30,p[2]+depth*.56],[.022,.022,.012],C.brass);
    }
   }
  }
  action=null;
  // Structural skeleton and nested central mechanism remain visible when open.
  for(const x of [-1.12,1.12])for(const z of [-1.12,1.12])box([x,0,z],[.075,2.75,.075],C.brass);
  for(const y of [-1.12,1.12]){
   for(const z of [-1.12,1.12])box([0,y,z],[2.3,.075,.075],C.brass);
   for(const x of [-1.12,1.12])box([x,y,0],[.075,.075,2.3],C.brass);
  }
  for(const y of [-.55,.55])box([0,y,0],[1.6,.10,1.6],C.olive);
  box([0,0,0],[.63,.63,.63],C.clay,[0,.3,0],'about:0');
  for(const z of [-.47,.47]){frame(0,0,z,.94,.94,.025,C.brass);for(const x of [-.47,.47])glow([x,0,z],[.018,.94,.018]);}
  for(const x of [-.47,.47])for(const y of [-.47,.47])glow([x,y,0],[.018,.018,.94]);
  // Light is recessed into selected seams rather than smeared over surfaces.
  const out=open?2.30:1.59;
  glow([-.58,.47,out],[.018,1.88,.014]);glow([.49,-.61,out],[2.00,.018,.014]);
  glow([out,-.06,-.57],[.014,2.92,.018]);glow([.05,out,.18],[2.85,.014,.018]);
  if(open){
   label('01 / THE BUILDER',[-1.25,-.27,2.47],[.85,.21]);
   label('02 / CURIOSITY',[1.12,.83,2.47],[.85,.21]);
   label('03 / COMMUNITY',[.30,-1.12,2.47],[.85,.21]);
  }
 }
 if(mode==='home'||mode==='about')core(mode==='about');
 if(mode==='projects'){
  base();action='project:0';pavilion(-1.6,-1.48,.72,1.45,.95,1.25,1,'01 / STAYNEST');terrace(-1.6,-.43,1.45,1.6,.55);
  action='project:1';pavilion(1.65,-1.48,1.2,1.3,.85,1.1,1,'02 / VOLT');
  action='project:2';pavilion(-1.65,-1.48,-1.10,1.40,1.1,1.22,2,'03 / GIGMATCH');
  action='project:3';pavilion(.45,-1.48,-1.05,1.35,1.05,1.25,3,'04 / RAG');
  action='project:4';pavilion(.15,-1.48,1.25,1.12,.66,.85,1,'05 / VIGIL');
  action=null;terrace(-.65,-.34,-.80,1.0,.5);stairs(1.02,-1.49,.5,.7,5,.12,.18);
  for(let j=0;j<6;j++)box([-.7+j*.23,-1.49,.1],[.20,.04,.38],C.stone);
  for(const [x,z,sc] of [[-2.30,1.65,.55],[2.25,-1.5,.7],[1.5,-.25,.48],[-.7,-1.7,.65]])plant(x,-1.51,z,sc,x*7);
 }
 if(mode==='skills'){
  box([0,0,0],[1.35,1.35,1.35],C.olive,[0,0,0],'skill:React');
  frame(0,0,.69,1.16,1.16,.025);label('SYSTEM',[0,.17,.711],[1.0,.25]);label('ENGINEERING',[0,-.19,.712],[1,.16]);
  const pos=[[-2,.8,.3],[1.6,1.25,-.5],[2,-.7,.7],[-1.6,-1.4,.5],[-.8,1.75,-1.1],[.3,-1.5,1.4],[-1.9,-.5,-1.3],[1.6,.4,-1.7]];
  pos.forEach((p,i)=>{
   const chosen=techs[i]===skill,linked=chosen||related[skill]?.includes(techs[i]);
   action='skill:'+techs[i];box(p,[.72,.72,.72],chosen?C.clay:C.chalk);
   frame(p[0],p[1],p[2]+.37,.54,.54,.018,chosen?C.glow:C.brass);
   label(techs[i],[p[0],p[1],p[2]+.39],[.62,.22],[0,0,0],'engrave');
   const mid=[p[0]*.56,p[1],p[2]*.56];
   line([p[0],p[1],p[2]],mid,.022,linked?C.glow:C.brass,linked);line(mid,[mid[0],0,mid[2]],.022,linked?C.glow:C.brass,linked);
   line([mid[0],0,mid[2]],[0,0,0],.022,linked?C.glow:C.brass,linked);
  });action=null;
 }
 if(mode==='journey'){
  // Three traversable flights, with genuine arched voids below the landings.
  action='milestone:0';stairs(-1.55,-1.6,1.8,1.05,8,.17,.24);box([-1.55,-.3,-.2],[1.25,.18,.9]);
  arch(-1.55,-1.56,-.15,1.2,1.4,.68);
  action='milestone:1';stairs(-1.12,-.24,-.33,1.0,7,.17,.25,'x');box([.62,.93,-.33],[1.0,.18,1.12]);arch(.57,-1.55,-.34,1.13,2.45,.66);
  action='milestone:2';stairs(.65,.96,-.53,.98,7,.17,.24);box([.65,2.15,-2.15],[1.12,.18,.7]);arch(.65,-.4,-1.75,1.15,2.6,.45);
  action='milestone:3';box([1.53,2.18,-2.0],[.70,.18,1.0]);box([1.94,2.55,-2.3],[.10,.7,1.1]);
  action=null;
  plant(-2.05,-.22,-.35,.48);plant(1.95,-1.5,-.4,.7);plant(1.48,2.28,-2.03,.5);
  const pts=[[-1.55,-1.38,1.92],[-1.13,-.10,.23],[.65,1.18,-.41],[1.53,2.3,-1.47]];
  pts.forEach((p,i)=>{label(['2022','2024','2025–29','2026'][i],p,[.65,.20],[0,0,0],milestone===i?'selected':'engrave','milestone:'+i);});
 }
 if(mode==='contact'){
  base(4.9,3.4);
  // Four nested portals: complete frames, not a solid wall.
  for(let j=0;j<4;j++){
   const w=3.45-j*.39,h=3.65-j*.25,z=-.6+j*.39;
   action=['contact:email','contact:github','contact:linkedin','contact:email'][j];
   for(const side of [-1,1]){
    for(let n=0;n<4;n++)box([side*w/2,-1.48+(n+.5)*h/4,z],[.30,h/4-.018,.30],(n+j)%7===0?C.olive:C.chalk);
   }
   box([0,h-1.48,z],[w+.30,.3,.30],j===2?C.clay:C.chalk);
   if(j===2||j===3){glow([-w/2+.16,h/2-1.48,z+.16],[.022,h,.022]);glow([w/2-.16,h/2-1.48,z+.16],[.022,h,.022]);glow([0,h-1.63,z+.16],[w-.30,.022,.022]);}
  }
  action=null;stairs(0,-1.50,1.60,2.4,4,.09,.19);
  plant(-2,-1.50,.5,.72);plant(2,-1.50,-.4,.9);
  label('LET’S CONNECT',[0,1.97,.75],[1.75,.18],[0,0,0],'engrave','contact:email');
 }
 if(mode==='resume'){
  const documents=[
   ['PARTH SARTHI','AI/ML & Full-Stack Developer','Ghaziabad, India','sarthiparth2006@gmail.com'],
   ['EDUCATION','B.Tech CSE (AI/ML)','Hi-Tech Institute of Engineering','2025 – 2029 / CGPA 7.14'],
   ['SELECTED WORK','VIGIL / Infrastructure monitoring','LifeLens / Career decision support','Praniti / Research concept'],
   ['TECHNICAL PRACTICE','React / Node.js / Python','FastAPI / MongoDB / REST APIs','Git / GitHub / Vercel'],
   ['RECOGNITION','USAII 2026 / Finalist','43 of 424 undergraduate teams','Far Away 2026 / Round 2'],
   ['COMMUNITY','The खेल Society / Treasurer','Entrepreneurship Cell / Former member','Teaching & student mentoring'],
  ];
  const panels=[
   {p:[0,-.86,1.0],r:[-Math.PI/2,0,0]},
   {p:[-1.75,-.86,1.0],r:[-Math.PI/2,0,-.08]},
   {p:[1.75,-.86,1.0],r:[-Math.PI/2,0,.08]},
   {p:[0,.32,-.09],r:[-.16,0,0]},
   {p:[1.77,.15,-.12],r:[-.27,-.13,0]},
   {p:[-1.77,-.86,-1.0],r:[-Math.PI/2,0,-.08]},
  ];
  // Every panel, inset, and hinge follows the same rigid panel transform.
  panels.forEach((panel,i)=>{
   const {p,r}=panel;action='resume:'+i;
   box(p,[1.62,2.04,.105],C.chalk,r);
   const nx=Math.sin(r[1])*Math.cos(r[0]),ny=-Math.sin(r[0]),nz=Math.cos(r[0])*Math.cos(r[1]);
   const front=p.map((v,j)=>v+[nx,ny,nz][j]*.062);
   label(documents[i].join('\n'),front,[1.48,1.89],r,'document');
   const bottom=[p[0],p[1]-.97*Math.cos(r[0]),p[2]-.97*Math.sin(r[0])];
   glow(bottom,[1.5,.018,.018],r);
   for(const s of [-1,1])box([p[0]+s*.48,bottom[1],bottom[2]],[.16,.07,.10],C.brass,r);
  });action=null;
 }
 if(mode==='staynest'){
  base(4.8,3.8);action='inspect:roof';
  pavilion(-.55,-1.48,-.15,2.15,1.25,1.9,1,'STAYNEST / RESIDENCE',false);
  // Move roof slabs together; the inhabited lower volume stays assembled.
  const roofY=inspect?1.15:-.31;
  box([-.55,roofY+.10,-.15],[2.47,.16,2.22],C.chalk,[inspect?-.15:0,0,0]);
  box([-.55,roofY+.20,-.15],[1.8,.05,1.65],C.olive,[inspect?-.15:0,0,0]);
  action=null;
  pavilion(1.1,-1.48,-.65,.90,.9,1.2,1);
  terrace(-.55,-1.36,1.12,2.5,.7);stairs(.2,-1.48,1.7,1.3,3,.10,.19);
  plant(-1.95,-1.5,1.0,.65);plant(1.85,-1.5,.8,.9);
  arch(1.15,-1.45,.05,.75,.90,.12);
 }
 if(mode==='volt'){
  base(3.8,3.2);action='inspect:receipt';
  box([0,-1.27,0],[2.3,.55,1.8],C.chalk);
  box([0,-.78,-.25],[1.8,.6,1.05],C.clay);
  box([0,.32,-.3],[1.94,1.94,.36],C.chalk,[-.15,0,0]);
  box([0,.32,-.08],[1.68,1.67,.06],C.dark,[-.15,0,0]);
  label('VOLT / UTILITY BILLING\nELECTRICITY + WATER\nReading → tariff → bill\nAdmin / Reader / Consumer',[0,.34,-.025],[1.54,1.48],[-.15,0,0],'screen');
  // Mechanical receipt is a conceptual billing representation, not a payment claim.
  box([0,-.92,.7],[1.36,.09,.48],C.stone);
  for(let j=0;j<4;j++)for(let k=0;k<3;k++)box([-.48+j*.31,-.84,.57+k*.18],[.23,.07,.13],k===2&&j===3?C.olive:C.dark);
  box([0,-.48,.55],[.95,.09,.10],C.dark);
  box([0,inspect?.03:-.35,.64],[.75,inspect?.90:.20,.025],C.light,[.1,0,0]);
  if(inspect)label('BILLING STUDY\nUsage + fixed charge\nProgressive tariff slabs',[0,.05,.665],[.68,.76],[.1,0,0],'document');
  glow([0,-1.57,.92],[1.7,.02,.02]);
 }
 if(mode==='gigmatch'){
  base(5.5,3.4);action='project:2';pavilion(-1.65,-1.48,0,1.15,1.0,1.25,2,'CUSTOMERS');
  pavilion(1.65,-1.48,0,1.15,1.0,1.25,2,'WORKERS');
  action='inspect:bridge';
  box([0,inspect?1.15:-.36,0],[2.35,.14,.65],C.chalk,[0,0,inspect?.12:0]);
  for(const side of [-1,1]){
   glass([0,inspect?1.45:-.06,side*.31],[2.3,.48,.025]);
   box([0,inspect?1.7:.19,side*.31],[2.4,.04,.04],C.brass);
   glow([0,inspect?1.10:-.42,side*.31],[2.28,.018,.018]);
  }
  action=null;arch(-1.65,-1.45,.68,.66,.90,.10);arch(1.65,-1.45,.68,.66,.9,.10);
  plant(-2.4,-1.5,1.0,.6);plant(2.35,-1.5,1.1,.6);
  for(let i=0;i<8;i++)box([i*.28-1,-1.49,1.1],[.23,.04,.4],C.stone);
 }
 if(mode==='rag'){
  base(4.8,4.0);action='inspect:retrieval';
  pavilion(0,-1.48,-.35,2.3,1.02,1.85,3,'KNOWLEDGE / RETRIEVAL');
  for(let f=0;f<3;f++){
   for(let i=0;i<14;i++)box([-1.01+i*.15,-1.22+f*1.02,.28],[.105,.32+sin(i)*.1,.20],i%4===0?C.clay:i%3===0?C.olive:C.stone);
   terrace(.10,-1.4+f*1.02,.94,2.6,.68);
  }
  for(let i=0;i<4;i++){
   const x=-1.8+i*1.2;box([x,-1.35,1.62],[.45,.22,.42],inspect?C.olive:C.stone);
   glow([x,-1.20,1.62],[.36,.018,.34]);
   label(['PDF','CHUNKS','RETRIEVE','ANSWER'][i],[x,-1.33,1.84],[.42,.14]);
   if(i<3)line([x+.23,-1.22,1.62],[x+.97,-1.22,1.62],.02,inspect?C.glow:C.brass,inspect);
  }
  if(inspect){line([.6,-1.22,1.62],[.6,-1.22,.65],.024,C.glow,true);line([.6,-1.22,.65],[.6,1.5,.65],.024,C.glow,true);}
  action=null;plant(-1.92,-1.49,-.6,.7);plant(1.9,-1.49,.3,.6);
 }
 if(mode==='vigil'){
  base(5.0,3.8);
  box([0,-.15,-1.15],[4.3,2.65,.20],C.olive);
  for(let i=0;i<3;i++){
   action='inspect:monitor';
   const x=(i-1)*1.30;
   const panelZ=inspect?-.48:-.96,panelY=inspect?.48:.3;
   box([x,panelY,panelZ],[1.19,1.28,.14],C.dark);
   label(['RAILMIND\nSENSOR INPUT\nGenerated test data','VIGIL\nANOMALY REVIEW\nMonitoring prototype','ACTION AGENT\nRECOMMENDATIONS\nHuman review'][i],[x,panelY,panelZ+.08],[1.08,1.16],[0,0,0],'screen');
   if(inspect)line([x,.3,-1.0],[x,panelY,panelZ-.08],.06,C.brass);
   box([x,-.69,.12],[1.24,.12,.95],C.chalk);
   box([x,-1.12,-.1],[.12,.78,.5],C.stone);
   box([x,-.61,.13],[.64,.04,.30],C.dark);
   box([x,-.39,-.13],[.7,.40,.06],C.dark,[-.18,0,0]);
   label('RAIL / '+(i+1),[x,-.39,-.089],[.63,.29],[-.18,0,0],'screen');
   box([x,-1.16,.78],[.47,.17,.45],C.olive);box([x,-.91,1.0],[.47,.54,.12],C.olive);
   line([x,-1.48,.78],[x,-1.14,.78],.07,C.brass);
  }
  action=null;glow([0,1.05,-1.00],[4.1,.025,.025]);plant(-2.1,-1.5,.6,.58);plant(2.12,-1.5,-.55,.65);
 }
 // Safety bounds are checked in tests. Empty parts retract into the core.
 return {parts,labels,hotspots};
}
