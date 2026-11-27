import { chromium } from '../.tools/ui/node_modules/playwright/index.mjs';
import AxeBuilder from '../.tools/ui/node_modules/@axe-core/playwright/dist/index.mjs';
import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
const base=process.env.TEST_URL||'http://127.0.0.1:5174/';
await mkdir('test-results',{recursive:true});
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--enable-unsafe-swiftshader']});
const report={base,checks:[],errors:[],accessibility:[]};
try{
 const context=await browser.newContext({viewport:{width:1440,height:1000}});
 const page=await context.newPage();
 page.on('pageerror',e=>report.errors.push(e.message));
 await page.goto(base);await page.locator('canvas').waitFor();await page.waitForTimeout(1800);
 await page.screenshot({path:'test-results/desktop.png',fullPage:true});
 const before=await page.locator('canvas').screenshot();
 const box=await page.locator('canvas').boundingBox();
 await page.mouse.move(box.x+box.width/2,box.y+box.height/2);
 await page.mouse.down();await page.mouse.move(box.x+box.width/2+100,box.y+box.height/2+20,{steps:12});await page.mouse.up();await page.waitForTimeout(300);
 assert(!before.equals(await page.locator('canvas').screenshot()),'Dragging changes the object view');
 await page.getByRole('button',{name:'Reset angle'}).click();
 report.checks.push('drag rotation and reset control');
 const canvas=await page.locator('canvas').elementHandle();
 for(const s of ['projects','skills','journey','about','resume','contact','home']){
  await page.locator('nav a[href="#'+s+'"]').click();
  await page.waitForTimeout(180);
  assert.equal(await page.locator('.scene').getAttribute('data-mode'),s);
  assert(await page.locator('h1').evaluate(el=>el===document.activeElement));
  assert(await canvas.evaluate(el=>el.isConnected),'Canvas should persist across sections');
  report.checks.push('section '+s);
 }
 await page.locator('nav a[href="#projects"]').click();
 await page.waitForTimeout(1500);
 const b=await page.locator('canvas').boundingBox();
 await page.mouse.click(b.x+b.width/2,b.y+b.height/2);
 await page.waitForTimeout(200);
 assert((await page.locator('.scene').getAttribute('data-mode'))!=='projects','District module opens a project');
 await page.keyboard.press('Escape');await page.locator('.project-list').waitFor();
 report.checks.push('3D district click');
 for(const id of ['staynest','volt','gigmatch','rag','vigil']){
  await page.locator('.project-list a[href="#projects/'+id+'"]').click();
  assert.equal(await page.locator('.scene').getAttribute('data-mode'),id);
  assert.equal(await page.locator('.detail-grid article').count(),3);
  await page.waitForTimeout(1100);
  await page.screenshot({path:'test-results/'+id+'.png'});
  await page.keyboard.press('Escape');await page.locator('.project-list').waitFor();
  report.checks.push('project '+id+' and Escape');
 }
 await page.locator('nav a[href="#skills"]').click();
 await page.getByRole('button',{name:'Python',exact:true}).click();
 assert.equal(await page.locator('.skill-results a').count(),2);
 await page.locator('.skill-results a').first().click();
 assert.equal(await page.locator('h1').innerText(),'Designs Law RAG');
 await page.goBack();assert.equal(await page.locator('.scene').getAttribute('data-mode'),'skills');
 await page.goto(base+'#resume');
 const pdf=await page.request.get(new URL('/Parth-Sarthi-Resume.pdf',base).href);assert.equal(pdf.status(),200);assert((await pdf.body()).subarray(0,4).toString()==='%PDF');
 for(const route of ['home','projects','projects/staynest','skills','journey','about','resume','contact']){
  await page.goto(base+'#'+route);await page.waitForTimeout(100);
  const result=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
  report.accessibility.push({route,violations:result.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)}))});
 }
 for(const width of [360,390,768]){
  const mobile=await browser.newPage({viewport:{width,height:844},isMobile:width<768,hasTouch:true});
  for(const route of ['home','projects','projects/volt','skills','journey','about','resume','contact']){
   await mobile.goto(base+'#'+route);
   assert(await mobile.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Overflow at '+width+' '+route);
   if(width<768)assert.equal(await mobile.locator('canvas').count(),0);
  }
  await mobile.goto(base);await mobile.screenshot({path:'test-results/mobile-'+width+'.png',fullPage:true});await mobile.close();
  report.checks.push('responsive '+width);
 }
 const reduced=await browser.newPage({reducedMotion:'reduce'});await reduced.goto(base+'#contact');
 assert.equal(await reduced.locator('canvas').count(),0);assert.equal(await reduced.locator('svg.static-form').count(),1);
 report.checks.push('reduced motion, PDF, filters, browser history, persistent canvas');
 assert.equal(report.errors.length,0);
 assert.equal(report.accessibility.flatMap(r=>r.violations).length,0,'Accessibility violations');
}finally{await writeFile('test-results/report.json',JSON.stringify(report,null,2));await browser.close();console.log(JSON.stringify(report,null,2));}
