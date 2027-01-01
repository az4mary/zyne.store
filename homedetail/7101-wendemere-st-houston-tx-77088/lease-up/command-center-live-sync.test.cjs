
"use strict";
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm"),assert=require("node:assert/strict");
const folder=__dirname;
const html=fs.readFileSync(path.join(folder,"command-center.html"),"utf8");
const roster=JSON.parse(fs.readFileSync(path.join(folder,"agent-outreach-list.json"),"utf8"));
const state=JSON.parse(fs.readFileSync(path.join(folder,"activity-state.json"),"utf8"));
for(const match of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new vm.Script(match[1]);
const status=vm.runInNewContext(html.match(/const STATUS_OPTS = (\[[\s\S]*?\]);/)[1]);
const block=html.match(/\/\/ LIVE_SYNC_V1_START:[\s\S]*?\/\/ LIVE_SYNC_V1_END/)[0];
const rev=roster.command_center_ui_revision;
const clone=val=>JSON.parse(JSON.stringify(val));
let tests=0;
function check(name,fn){try{fn();tests++;console.log("PASS "+name);}catch(e){console.error("FAIL "+name);throw e;}}
const storage=new Map(),session=new Map(),elements=new Map();
let reloads=0,networkCount=0,mode="ok",remoteRoster=clone(roster),remoteState=clone(state),modalOpening=0,modalOpen=false;
const node=id=>{if(!elements.has(id))elements.set(id,{value:"",textContent:""});return elements.get(id);};
const context={
  STATUS_OPTS:status,UI_REVISION:rev,STORAGE_STATE:"state",STORAGE_DIRTY:"dirty",STORAGE_FEED:"feed",STORAGE_RELOAD:"reload",
  agents:[],outreachTemplates:{},liveState:clone(state),dirtyLocal:false,localFormEdited:false,
  modalAgentId:null,modalPitchBaseline:null,pullInFlight:null,lastPullAt:"",lastGoodData:false,firstPull:true,ghCooldownUntil:0,activeRent:1295,lastRemoteSha:null,
  TextDecoder,Uint8Array,atob,AbortSignal,Date,JSON,
  safeReadJson:(key,fallback)=>storage.has(key)?clone(storage.get(key)):fallback,
  safeWriteJson:(key,value)=>storage.set(key,clone(value)),
  renderAll:()=>{},renderAds:()=>{},renderModalStatusButtons:()=>{},
  setSyncIndicator:(level,label,detail)=>{node("sync-detail").textContent=detail;node("sync-label").textContent=label;},
  showToast:()=>{},
  openPitchModal:(id,focus)=>{modalOpening++;node("modal-pitch").value=context.outreachTemplates[id].body;context.modalPitchBaseline=node("modal-pitch").value;},
  document:{getElementById:node,querySelector:()=>modalOpen?{}:null,activeElement:{tagName:"BODY"}},
  sessionStorage:{getItem:k=>session.get(k)||null,setItem:(k,v)=>session.set(k,v)},
  window:{location:{reload:()=>reloads++}},
  fetch:async(url,opts)=>{
    networkCount++;
    assert.equal(opts.method,"GET");assert.equal(opts.credentials,"omit");assert.equal(opts.headers.Authorization,undefined);
    assert.match(url,/^https:\/\/api.github.com\/repos\/az4mary\/zyne.store\/contents\/homedetail\//);
    const name=url.includes("agent-outreach-list")?"agent-outreach-list.json":"activity-state.json";
    if(mode==="network")throw Error("offline fixture");
    if(mode==="rate")return {ok:false,status:429,headers:{get:k=>k==="retry-after"?"600":null}};
    await new Promise(resolve=>setTimeout(resolve,5));
    const obj=name==="agent-outreach-list.json"?remoteRoster:remoteState;
    const value=mode==="badmeta"?{}:{name,type:"file",encoding:"base64",sha:"a".repeat(40),content:Buffer.from(JSON.stringify(obj),"utf8").toString("base64")};
    return {ok:true,status:200,headers:{get:()=>null},json:async()=>value};
  }
};
vm.createContext(context);vm.runInContext(block,context);
const run=source=>vm.runInContext(source,context);
(async()=>{
  check("canonical roster/state validate; aggregate counts agree",()=>{
    assert.equal(run("validateRoster("+JSON.stringify(roster)+").roster.length"),38);
    assert.equal(run("validateActivity("+JSON.stringify(state)+").activities.length"),state.activities.length);
    assert.equal(Object.values(state.agents).filter(x=>x.status==="Queued").length,roster.summary.queued_unsent_email_count);
    assert.equal(Object.values(state.agents).filter(x=>x.status==="Email Sent").length,roster.summary.previously_sent_email_count);
  });
  await Promise.all([run("fetchRemoteState(false)"),run("fetchRemoteState(true)"),run("fetchRemoteState(false)")]);
  check("concurrent manual/poll requests share one pair; credentials omitted",()=>{
    assert.equal(networkCount,2);assert.equal(context.agents.length,38);assert.equal(context.outreachTemplates["w1-1"].body,roster.agents.find(a=>a.id==="w1-1").email_body);
    assert.equal(context.liveState.har_price_live_at_target,true);assert.equal(context.lastGoodData,true);
  });
  const baseBody=context.outreachTemplates["w1-1"].body;
  remoteRoster.agents.find(a=>a.id==="w1-1").email_body+="\nFixture updated template";
  context.modalAgentId="w1-1";context.modalPitchBaseline=baseBody;node("modal-pitch").value=baseBody;
  await run("fetchRemoteState(false)");
  check("later Norberto change updates actual clean modal and template",()=>{
    assert.equal(modalOpening,1);assert.match(node("modal-pitch").value,/Fixture updated template/);assert.match(context.outreachTemplates["w1-1"].body,/Fixture updated template/);
  });
  node("modal-pitch").value+="\nLocal edited draft";const edited=node("modal-pitch").value;
  remoteRoster.agents.find(a=>a.id==="w1-1").email_body+="\nRemote second change";
  await run("fetchRemoteState(false)");
  check("edited modal preserved and marked outdated",()=>{assert.equal(node("modal-pitch").value,edited);assert.match(node("modal-sub").textContent,/preserved/);assert.equal(modalOpening,1);});
  const previous=JSON.stringify(context.outreachTemplates),last=context.lastPullAt;
  remoteState.agents["w1-1"].status="ILLEGAL";
  await run("fetchRemoteState(false)");
  check("invalid state rejects whole batch; retains validated templates and status",()=>{assert.equal(JSON.stringify(context.outreachTemplates),previous);assert.equal(context.lastPullAt,last);assert.equal(context.liveState.agents["w1-1"].status,state.agents["w1-1"].status);});
  remoteState=clone(state);
  remoteRoster.agents.push(clone(remoteRoster.agents[0]));await run("fetchRemoteState(false)");
  check("duplicate roster ID rejects whole batch",()=>assert.equal(JSON.stringify(context.outreachTemplates),previous));
  remoteRoster.agents.pop();
  mode="badmeta";await run("fetchRemoteState(false)");
  check("bad Contents metadata preserves both datasets",()=>assert.equal(JSON.stringify(context.outreachTemplates),previous));
  mode="network";await run("fetchRemoteState(false)");
  check("offline failure preserves last-good data with visible status",()=>{assert.equal(JSON.stringify(context.outreachTemplates),previous);assert.match(node("sync-label").textContent,/retained previous data/);});
  mode="ok";
  const added=clone(remoteRoster.agents.find(a=>a.id==="w1-2"));added.id="w4-test";added.wave="Wave 4";added.email="test-fixture@example.invalid";added.name="Fixture-only";added.email_body="Fixture-only review template";added.email_subject="Fixture only";
  remoteRoster.agents=remoteRoster.agents.filter(a=>a.id!=="w1-1");remoteRoster.agents.push(added);
  remoteState.agents[added.id]=clone(state.agents["w1-2"]);
  await run("fetchRemoteState(false)");
  check("new/removed contact reconciled; removed local draft/history retained",()=>{
    assert.equal(context.agents.length,38);assert.ok(context.agents.some(a=>a.id==="w4-test"));assert.ok(!context.agents.some(a=>a.id==="w1-1"));
    assert.ok(context.liveState.agents["w1-1"]);assert.equal(node("modal-pitch").value,edited);assert.match(node("modal-sub").textContent,/removed/);
  });
  context.modalAgentId=null;
  context.localFormEdited=false;context.dirtyLocal=true;
  context.liveState.agents["w1-2"].note="Local unsynced note";context.liveState.agents["w1-2"].updated_at="2027-01-02T22:00:00Z";context.liveState.checks["mr-0"]=true;
  context.liveState.activities.unshift({id:"fixture-local-event",timestamp:"2027-01-02T22:00:00Z",agent_id:"w1-2",status:"Queued"});
  remoteState.agents["w1-2"].note="Remote note";remoteState.agents["w1-3"].note="Remote updated other contact";remoteState.agents["w1-3"].updated_at="2027-01-03T22:00:00Z";remoteState.checks["mr-0"]=false;
  remoteRoster.command_center_ui_revision="fixture-next-ui";
  await run("fetchRemoteState(false)");
  check("dirty local record/check/activity retained while unrelated newer remote record applied and reload deferred",()=>{
    assert.equal(context.liveState.agents["w1-2"].note,"Local unsynced note");assert.equal(context.liveState.checks["mr-0"],true);assert.equal(context.liveState.agents["w1-3"].note,"Remote updated other contact");assert.ok(context.liveState.activities.some(e=>e.id==="fixture-local-event"));assert.equal(reloads,0);assert.match(node("sync-detail").textContent,/Reload deferred/);
  });
  context.dirtyLocal=false;context.localFormEdited=false;
  run("maybeReloadRevision('fixture-next-ui')");run("maybeReloadRevision('fixture-next-ui')");
  check("revision guarded once; stale local file cannot enter reload loop",()=>{assert.equal(reloads,1);assert.match(node("sync-detail").textContent,/already attempted/);});
  context.localFormEdited=true;run("maybeReloadRevision('fixture-another-ui')");
  check("unsaved form edit blocks another revision reload",()=>assert.equal(reloads,1));
  mode="rate";const before=networkCount;await run("fetchRemoteState(false)");await run("fetchRemoteState(false)");
  check("429 backoff blocks immediate duplicate API requests",()=>{assert.equal(networkCount,before+2);assert.ok(context.ghCooldownUntil>Date.now()+590000);});
  context.agents=[];context.outreachTemplates={};run("restoreLastGoodFeed()");
  check("offline reload restores validated last-good roster from local storage",()=>{assert.equal(context.agents.length,38);assert.ok(context.outreachTemplates["w4-test"]);assert.match(node("sync-label").textContent,/Cached validated/);});
  check("no active incentive or automatic write from pull",()=>{assert.equal(roster.active_campaign.tenant_agent_bonus_usd,0);assert.equal(roster.active_campaign.move_in_special_usd,0);assert.equal(roster.active_campaign.target_rent_monthly_usd,1295);assert.ok(!/\bPUT\b|\bPOST\b|pushRemoteState\(\)/.test(block));assert.ok(html.includes("const outreachReviewOnly = true"));});
  console.log("PASS TOTAL "+tests+" tests; simulated network only, no real messages or writes");
})().catch(err=>{console.error(err);process.exitCode=1;});
