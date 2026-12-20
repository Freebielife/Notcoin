'use strict';
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
const {chromium}=require('playwright');

(async()=>{
 const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
 try {
  for(const width of [320,390,800,1280]){
   const context=await browser.newContext({
    viewport:{width,height:850},
    permissions:['clipboard-read','clipboard-write']
   });
   const page=await context.newPage(), errors=[];
   page.on('pageerror',err=>errors.push(err.message));
   page.on('dialog',dialog=>dialog.dismiss());
   await page.route('https://**/*',route=>{
    if(route.request().resourceType()==='fetch')
     return route.fulfill({status:200,contentType:'application/json',
       body:fs.readFileSync('data/snapshot.json','utf8')});
    return route.abort();
   });
   await page.goto('file://'+path.resolve('index.html'));
   await page.waitForSelector('#rank .rankingRow');
   assert.equal(await page.locator('.hero .tradeActions a').count(),2,'Hero has exactly 2 links');
   assert.equal(await page.locator('a[href*="ref_freebie_"]').count(),2,'Two safe buy links');
   const urls=await page.locator('a[href*="ref_freebie_"]').evaluateAll(nodes=>nodes.map(x=>x.href));
   assert.equal(urls[0],urls[1],'Same approved deep link twice');
   assert.ok(urls[0].endsWith('EQAvlWFDxGF2lXm67y4yzC17wYKD9A0guwPkMs1gOsM__NOT'),
    'Kito Trade must preselect real NOT jetton');
   assert.ok(await page.locator('#discoveredPools details').count()>=4,'4 main groups plus discovered DEXes');
   assert.equal(await page.locator('#discoveredPools details[open]').count(),0,'All DEX groups closed initially');
   await page.locator('#discoveredPools details summary').first().click();
   assert.equal(await page.locator('#discoveredPools details[open]').count(),1);
   assert.equal(await page.locator('#rank .rankingRow').count(),10);
   const more=page.locator('#holdersMore');assert.ok(await more.isVisible(),'TOP 20 control');
   await more.click();assert.equal(await page.locator('#rank .rankingRow').count(),20);
   await more.click();assert.equal(await page.locator('#rank .rankingRow').count(),10);
   assert.equal(await page.locator('#burnSummary .burnLine').count(),3,'3 burn lines');
   assert.equal(await page.locator('#burnTitle').textContent(),'Сожжено');
   await page.locator('#en').click();
   assert.equal(await page.locator('#burnTitle').textContent(),'Burned');
   await page.locator('#ru').click();
   const brand=await page.locator('.brandMark').evaluate(n=>getComputedStyle(n).backgroundImage);
   assert.ok(brand.includes('data:image/webp;base64,'),'Brand logo self-contained');
   const flag=await page.locator('[data-brand="project"] .brandGlyph').first()
      .evaluate(n=>getComputedStyle(n).backgroundImage);
   // Motion flags appear through CSS variable, not the separate hero brand.
   const cssVars=await page.evaluate(()=>getComputedStyle(document.documentElement)
      .getPropertyValue('--project-flag'));
   assert.ok(cssVars.includes('data:image/webp;base64,'),'Flag #036 self-contained');
   assert.notEqual(brand,flag,'Token flag and hero logo must differ');
   const layout=await page.evaluate(()=>({
    width:document.documentElement.clientWidth,
    scroll:document.documentElement.scrollWidth,
    extra:document.querySelectorAll('script[src],link[rel="stylesheet"],iframe,img[src^="https:"]').length
   }));
   assert.ok(layout.scroll<=layout.width+1,'Overflow '+JSON.stringify(layout));
   assert.equal(layout.extra,0,'No third-party runtime graphic or script dependencies');
   assert.deepEqual(errors,[],errors.join('; '));
   await page.screenshot({path:'build/notcoin-v2-'+width+'.png',fullPage:true});
   console.log('NOT v2 responsive smoke pass',width);
   await context.close();
  }
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
