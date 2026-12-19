const {chromium}=require('playwright');(async()=>{const [,,src,out]=process.argv;const b=await chromium.launch();const p=await b.newPage({viewport:{width:1240,height:1000},deviceScaleFactor:2});
await p.goto('file://'+require('path').resolve(src));await p.waitForTimeout(2500);await p.evaluate(()=>document.fonts.ready);
await p.screenshot({path:out+'.png',fullPage:true});const h=await p.evaluate(()=>document.body.scrollHeight);
await p.pdf({path:out+'.pdf',width:'1240px',height:(h+2)+'px',printBackground:true,pageRanges:'1'});await b.close()})()
