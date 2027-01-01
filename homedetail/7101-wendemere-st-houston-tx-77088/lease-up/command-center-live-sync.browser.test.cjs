
"use strict";
// Optional real file:// DOM smoke using installed Playwright and local Chromium.
// All HTTP(S) requests are simulated or blocked; no account/browser profile is used.
const fs=require("node:fs"),path=require("node:path"),assert=require("node:assert/strict"),{pathToFileURL}=require("node:url");
const {chromium}=require("playwright");
const dir=__dirname;
const r=JSON.parse(fs.readFileSync(path.join(dir,"agent-outreach-list.json"),"utf8"));
const s=JSON.parse(fs.readFileSync(path.join(dir,"activity-state.json"),"utf8"));
const clone=x=>JSON.parse(JSON.stringify(x));
(async()=>{
 const browser=await chromium.launch({headless:true,...(process.env.LEASE_CHROMIUM?{executablePath:process.env.LEASE_CHROMIUM}:{})});
 try {
  const context=await browser.newContext(),page=await context.newPage();
  let calls=0,feed=clone(r),state=clone(s),offline=false;
  const errors=[];page.on("pageerror",err=>errors.push(err.message));
  await context.route("**/*",async route=>{
   const req=route.request(),url=req.url();
   if(url.startsWith("https://api.github.com/repos/az4mary/zyne.store/contents/homedetail/7101-wendemere-st-houston-tx-77088/lease-up/")){
    assert.equal(req.method(),"GET");assert.equal(req.headers().authorization,undefined);
    calls++;const name=url.includes("agent-outreach-list.json")?"agent-outreach-list.json":"activity-state.json";
    const payload=name==="agent-outreach-list.json"?feed:state;
    if(offline)return route.fulfill({status:503,headers:{"access-control-allow-origin":"*"},body:"offline fixture"});
    return route.fulfill({status:200,headers:{"access-control-allow-origin":"*","content-type":"application/json"},
     body:JSON.stringify({name,type:"file",sha:"a".repeat(40),encoding:"base64",content:Buffer.from(JSON.stringify(payload)).toString("base64")})});
   }
   if(url.startsWith("http://")||url.startsWith("https://"))return route.abort();
   await route.continue();
  });
  await page.goto(pathToFileURL(path.join(dir,"command-center.html")).href);
  await page.waitForFunction(()=>document.getElementById("sync-label").textContent.includes("Live roster"));
  assert.equal(calls,2);assert.equal(await page.locator("#agents-tbody tr").count(),38);
  await page.locator('[data-agent-id="w1-1"][data-action="open-modal"]').click();
  const box=page.locator("#modal-pitch");
  const current=await box.inputValue();assert.equal(current,r.agents.find(x=>x.id==="w1-1").email_body);assert.ok(current.includes("Lauren Whitaker"));assert.ok(!/bonus/i.test(current));
  feed.agents.find(x=>x.id==="w1-1").email_body+="\nDOM fixture update";
  await page.locator("#btn-refresh-live").evaluate(el=>el.click());
  await page.waitForFunction(()=>document.getElementById("modal-pitch").value.includes("DOM fixture update"));
  await box.fill((await box.inputValue())+"\nUser edit fixture");
  feed.agents.find(x=>x.id==="w1-1").email_body+="\nRemote iteration";
  await page.locator("#btn-refresh-live").evaluate(el=>el.click());
  await page.waitForFunction(()=>document.getElementById("modal-sub").textContent.includes("preserved"));
  assert.match(await box.inputValue(),/User edit fixture/);assert.doesNotMatch(await box.inputValue(),/Remote iteration/);
  offline=true;await page.locator("#btn-refresh-live").evaluate(el=>el.click());
  await page.waitForFunction(()=>document.getElementById("sync-label").textContent.includes("retained"));
  assert.match(await box.inputValue(),/User edit fixture/);
  assert.equal(errors.length,0,errors.join("; "));
  console.log("PASS real Chromium file:// mock: initial roster, manual refresh, open pitch replacement, edited draft retained, offline fallback, no page errors; only "+calls+" simulated GETs.");
 } finally {await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
