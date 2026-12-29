const { chromium } = require('playwright');
const fs = require('fs');
(async()=>{
 const browser=await chromium.launch({headless:true,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--disable-dev-shm-usage','--autoplay-policy=no-user-gesture-required']});
 const ctx=await browser.newContext({viewport:{width:1280,height:720},deviceScaleFactor:1,recordVideo:{dir:'/tmp/tire-video',size:{width:1280,height:720}}});
 const t0=Date.now();const page=await ctx.newPage();page.on('pageerror',e=>console.log('PAGE',e.message));
 await page.goto('http://127.0.0.1:4173/',{waitUntil:'load',timeout:90000});
 await page.locator('#btn-start').waitFor({state:'visible',timeout:45000});
 await page.waitForTimeout(1500);await page.locator('#btn-start').click();
 await page.waitForTimeout(650);await page.keyboard.press('Escape');
 await page.locator('#btn-pause').waitFor({state:'visible',timeout:20000});
 const start=(Date.now()-t0)/1000;fs.writeFileSync('/tmp/tire-start',String(Math.max(0,start-0.4)));
 for(const [key,wait] of [['q',750],['w',820],['ArrowLeft',550],['e',850],['f',650],['Space',550],['q',700],['r',900],['ArrowDown',650],['w',800],['e',800],['q',700],['f',700],['ArrowRight',550],['r',850],['w',700],['e',800],['q',700],['w',800]]){
   await page.keyboard.press(key,{delay:key==='ArrowDown'?300:70});await page.waitForTimeout(wait);
 }
 await page.waitForTimeout(1000);
 const video=page.video();await ctx.close();await video.saveAs('/tmp/tire-raw.webm');await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
