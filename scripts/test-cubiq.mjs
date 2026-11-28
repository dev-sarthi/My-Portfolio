import { chromium } from '../.tools/ui/node_modules/playwright/index.mjs';
import AxeBuilder from '../.tools/ui/node_modules/@axe-core/playwright/dist/index.mjs';
import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import {createArchitecture,capacity} from '../src/cubiq/architecture.js';
const base=process.env.TEST_URL||'http://127.0.0.1:5174/';
const dir='test-results/architecture';await mkdir(dir,{recursive:true});
const report={base,checks:[],errors:[],accessibility:[],rendering:[],limits:'Chrome test environment; viewport/touch emulation is not a physical-device benchmark.'};
for(const mode of ['home','projects','skills','journey','resume','about','contact','staynest','volt','gigmatch','rag','vigil']){
 const model=createArchitecture(mode);for(const [kind,parts] of Object.entries(model.parts)){assert(parts.length<=capacity[kind]);for(const p of parts)assert([...p.p,...p.s,...p.r].every(Number.isFinite));}
}
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--enable-unsafe-swiftshader']});
const context=await browser.newContext({viewport:{width:1512,height:1000},permissions:['clipboard-read','clipboard-write']});const page=await context.newPage();
page.on('pageerror',e=>report.errors.push(e.message));page.on('console',m=>{if(m.type()==='error'&&!m.text().includes('favicon'))report.errors.push(m.text());});
async function ready(p=page){await p.waitForTimeout(150);await p.locator('canvas[data-phase="Ready"]').waitFor({timeout:30000});await p.waitForTimeout(120);}
async function route(r,p=page){await p.goto(base+'#'+r);await ready(p);}
async function shot(name,p=page){await p.evaluate(()=>window.scrollTo(0,0));await p.screenshot({path:dir+'/'+name+'.png'});}
async function record(mode,p=page){report.rendering.push({mode,viewport:p.viewportSize(),...await p.locator('canvas').evaluate(el=>({...el.dataset}))});}
try{
 if(!process.argv.includes('--tail')){
 await route('home');await page.getByRole('button',{name:'Pause idle',exact:true}).click();await ready();await shot('desktop-home');await record('home');
 const canvas=await page.locator('canvas').elementHandle();
 const bounds=await page.locator('canvas').boundingBox();
 const before=await page.locator('canvas').screenshot();
 await page.mouse.move(bounds.x+bounds.width*.55,bounds.y+bounds.height*.45);await page.mouse.down();await page.mouse.move(bounds.x+bounds.width*.72,bounds.y+bounds.height*.48,{steps:12});await page.mouse.up();await page.waitForTimeout(350);
 assert(!before.equals(await page.locator('canvas').screenshot()));await page.getByRole('button',{name:'Reset view',exact:true}).click();await ready();console.log('CHECKPOINT');report.checks.push('Real-time orbit and reset');
 await page.locator('nav a[href="#projects"]').click();await page.waitForTimeout(440);await shot('transition-unlock');await page.waitForTimeout(450);await shot('transition-reconfigure');await ready();await shot('desktop-projects');assert(await canvas.evaluate(el=>el.isConnected));console.log('CHECKPOINT');report.checks.push('Persistent geometry through district assembly');
 for(const section of ['skills','journey','resume','about','contact','home']){
  await page.locator('nav a[href="#'+section+'"]').click();await ready();await shot('desktop-'+section);await record(section);assert(await canvas.evaluate(el=>el.isConnected));
 }
 // Interrupt multiple running timelines, and verify the final destination settles.
 for(const s of ['projects','skills','about','journey','contact']){await page.locator('nav a[href="#'+s+'"]').click();await page.waitForTimeout(100);}
 await ready();assert.equal(await page.locator('.scene').getAttribute('data-mode'),'contact');console.log('CHECKPOINT');report.checks.push('Interrupted and reverse assembly');
 for(const id of ['staynest','volt','gigmatch','rag','vigil']){
  await route('projects/'+id);await shot('project-'+id);await record(id);
  const a=await page.locator('canvas').screenshot();await page.locator('.inspect-button').click();await ready();const b=await page.locator('canvas').screenshot();assert(!a.equals(b),id+' inspection must change geometry');await shot('inspect-'+id);
  await page.keyboard.press('Escape');await ready();assert.equal(await page.locator('.scene').getAttribute('data-mode'),'projects');
 }
 console.log('CHECKPOINT');report.checks.push('Five project models, five mechanical inspections, Escape');
 await route('skills');await page.getByRole('button',{name:'Python',exact:true}).click();await ready();assert.equal(await page.locator('.skill-results a').count(),2);assert((await page.locator('.connections').innerText()).includes('LangChain'));
 await page.locator('.skill-results a').first().click();await ready();assert.equal(await page.locator('h1').innerText(),'Designs Law RAG');await page.goBack();await ready();assert.equal(await page.locator('.scene').getAttribute('data-mode'),'skills');console.log('CHECKPOINT');report.checks.push('Skill connections, actual project filters and history');
 }
 await route('journey');await page.locator('.timeline button').nth(3).click();assert.equal(await page.locator('.timeline article[data-selected=true] button').innerText(),'2026 ↗');
 await route('contact');await page.bringToFront();await page.getByRole('button',{name:'Copy email',exact:true}).click();await page.getByText('Email copied.',{exact:true}).waitFor({timeout:8000});
 const pdf=await page.request.get(new URL('/Parth-Sarthi-Resume.pdf',base).href);assert.equal(pdf.status(),200);assert.equal((await pdf.body()).subarray(0,4).toString(),'%PDF');console.log('CHECKPOINT');report.checks.push('Milestone selection, clipboard, original PDF');
 // Scan visible geometry to exercise a real raycast-selected district building.
 await route('projects');const box=await page.locator('canvas').boundingBox();let selected=false;
 for(const y of [.55,.65,.45,.75,.35]){for(const x of [.5,.6,.4,.7,.3]){await page.mouse.move(box.x+box.width*x,box.y+box.height*y);await page.waitForTimeout(30);const caption=await page.locator('.phase').innerText();if(/StayNest|Volt Billing|GigMatch|Designs Law RAG|VIGIL/.test(caption)){await page.mouse.click(box.x+box.width*x,box.y+box.height*y);await ready();selected=(await page.locator('.scene').getAttribute('data-mode'))!=='projects';if(selected)break;}}if(selected)break;}
 assert(selected,'Raycasting selects a project building');console.log('CHECKPOINT');report.checks.push('3D building hover and raycast selection');
 for(const r of ['home','projects','skills','journey','resume','about','contact','projects/vigil']){
  await route(r);const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();report.accessibility.push({route:r,violations:result.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)}))});
 }
 for(const width of [360,390,768]){
  const ctx=await browser.newContext({viewport:{width,height:844},isMobile:width<768,hasTouch:true});const p=await ctx.newPage();p.on('pageerror',e=>report.errors.push('mobile: '+e.message));
  for(const r of ['home','projects','skills','journey','resume','about','contact']){
   await route(r,p);assert.equal(await p.locator('canvas').count(),1);assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Overflow '+width+' '+r);if(width===390){await shot('mobile-'+r,p);await record('mobile-'+r,p);}
  }
  if(width===390){const b=await p.locator('canvas').boundingBox(),before=await p.locator('canvas').screenshot();const cdp=await ctx.newCDPSession(p);await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:b.x+b.width*.45,y:b.y+b.height*.5}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:b.x+b.width*.70,y:b.y+b.height*.55}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await p.waitForTimeout(300);assert(!before.equals(await p.locator('canvas').screenshot()),'Touch rotates mobile model');}
  await ctx.close();console.log('CHECKPOINT');report.checks.push('Live 3D and responsive layout at '+width+'px');
 }
 const reduced=await browser.newContext({reducedMotion:'reduce',viewport:{width:1280,height:900}});const rp=await reduced.newPage();await route('home',rp);await rp.locator('nav a[href="#contact"]').click();await rp.waitForTimeout(150);assert.equal(await rp.locator('canvas').getAttribute('data-phase'),'Ready');assert.equal(await rp.locator('canvas').count(),1);console.log('CHECKPOINT');report.checks.push('Reduced motion keeps interactive 3D with instant assembly');await reduced.close();
 assert.equal(report.errors.length,0,'Browser errors');assert.equal(report.accessibility.flatMap(x=>x.violations).length,0,'Accessibility violations');
}finally{await writeFile(dir+'/report.json',JSON.stringify(report,null,2));console.log(JSON.stringify(report,null,2));await browser.close();}
