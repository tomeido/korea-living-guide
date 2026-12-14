/* From the repository root: node tools/check.cjs */
'use strict';
const assert=require('node:assert/strict'),fs=require('fs');
global.window=global;
for(const f of ['actions','icons','weather','films','library','model'])require('../guide/'+f+'.js');
const sum=x=>x.reduce((a,b)=>a+b,0);
const near=(a,b)=>assert(Math.abs(a-b)<1e-5,'balance '+a+' != '+b);
assert.equal(WEATHER.length,6);
for(const [i,w] of WEATHER.entries()){
 for(let list of [w.pv,w.mm10])assert(list.length===1095&&list.every(x=>Number.isInteger(x)&&x>=0));
 assert.equal(w.pv100.length,26280);
 assert(w.pv100.every(x=>Number.isInteger(x)&&x>=0));
 for(let j=0;j<1095;j++)assert(Math.abs(sum(w.pv100.slice(j*24,j*24+24))-w.pv[j]*100)<=51);
 const s={...Model.defaults,...Model.presets[1],schedule:0,supply:28};
 let a=Model.simulate(s,w);
 assert.equal(a.days,1095);assert.equal(a.power.days,0);assert.equal(a.water.days,0);
 assert.equal(a.wash.days,[260,268,253,262,262,271][i]);assert.equal(a.ld.win,256);
 assert.equal(Model.simulate({...s,supply:0},w).water.first,'2021-01-09');
 const hard={...s,dark:7,dry:14};
 assert.equal(Model.simulate({...hard,supply:20},w).water.days,34);
 let b=Model.simulate(hard,w);assert.equal(b.water.days,18);assert.equal(b.water.max,6);
 assert.equal(b.power.days,[16,14,14,15,16,15][i]);
 assert.equal(Model.simulate({...s,heatElec:1},w).power.days,453);
 for(const p of Model.presets)for(let yr of [0,2021,2022,2023]){
   const q={...hard,...p,supply:p.clean+5,stock:57,startRain:50};
   const d=Model.simulate(q,w,yr,true);
   assert.equal(d.rows.length,yr?365:1095);
   let prev=d.cap*q.stock/100,clean=q.tank,wet=q.barrel*q.startRain/100,unfilled=0;
   for(const [day,sun,need,e,fail,loss,inflow,safe,noWater,mm,capture,wash,spill,noWash] of d.rows){
    assert(e>=0&&e<=d.cap&&safe>=0&&safe<=q.tank&&wash>=0&&wash<=q.barrel);
    near(prev+sun+fail,e+need+loss);
    near(wet+capture+noWash,wash+spill+q.grey);
    let overflow=Math.max(0,clean+inflow-q.clean-q.tank);unfilled+=overflow;
    near(clean+inflow+noWater,safe+overflow+q.clean);
    if(fail>1e-7&&q.pump)assert.equal(inflow,0);
    if(['12','01','02'].includes(day.slice(5,7)))assert.equal(capture,0);
    prev=e;clean=safe;wet=wash;
   }
   near(d.waterWaste,unfilled);near(d.power.days,sum(d.months.map(k=>k.power)));
   near(d.wash.days,sum(d.months.map(k=>k.wash)));near(d.water.days,sum(d.months.map(k=>k.water)));
 }
}
let s={...Model.defaults,...Model.presets[1],schedule:0};
const zero=Model.simulate({...s,watts:0,bat:0,barrel:0,tank:0},WEATHER[0]);
assert(zero.power.days===1095&&zero.water.days===1095&&zero.wash.days===1095);
near(Model.heat({...s,hot:20}).hot,697.8);
for(const [transit,days,minimum] of [[0,16,2663],[80,22,3563],[300,49,6039]]){
 const x={...s,transit,dark:7,dry:14,supply:28};
 let o=Model.simulate(x,WEATHER[0]);assert.equal(o.power.days,days);
 assert.equal(Math.ceil(o.peak/.8),minimum);
 assert.equal(Model.simulate({...x,bat:minimum},WEATHER[0]).power.days,0);
 assert(Model.simulate({...x,bat:minimum-1},WEATHER[0]).power.days>0);
}
assert.equal(Model.simulate({...s,keep:35},WEATHER[0]).power.days,3);
assert.equal(Model.budget({land:0,house:0,works:150,tax:10,deposit:500,gear:300,move:60,vehicle:92,rent:30,living:35,fuel:8,travel:3.5,consumables:1.5,saved:3.5,end:0,refund:500,resale:20,already:0}).net,3526);
// Hourly curves preserve the daily energy, but not the time of charging and use.
for(const [idx,w] of WEATHER.entries())for(const schedule of [1,2]){
 const hard={...s,schedule,supply:28,dark:7,dry:14};
 let a=Model.simulate(hard,w,0,'hours');
 assert.equal(a.power.days,(schedule===1?[21,19,19,21,21,20]:[21,19,19,21,21,21])[idx]);
 assert.equal(a.water.days,18);assert.equal(a.hours.length,26280);
 assert.equal(a.shortHours,a.hours.filter(row=>row[5]>1e-7).length);
 assert.equal(a.nightHours,a.hours.filter(row=>(row[1]>=18||row[1]<6)&&row[5]>1e-7).length);
 const b=Math.ceil(a.peak/.8);
 assert.equal(Model.simulate({...hard,bat:b},w).power.days,0);
 assert(Model.simulate({...hard,bat:b-1},w).power.days>0);
 let prev=a.cap;
 for(let j=0;j<1095;j++){
  const hh=a.hours.slice(j*24,j*24+24),r=a.rows[j];
  for(const [hour,row] of hh.entries()){
   assert.equal(row[0],r[0]);assert.equal(row[1],hour);
   near(prev+row[2]+row[5],row[3]+row[4]+row[6]);prev=row[4];assert(prev>=0&&prev<=a.cap);
  }
  near(r[3],prev);
  for(const k of [1,2,4,5])near(r[k],sum(hh.map(x=>x[k+1])));
  if(r[4]>1e-7)assert.equal(r[6],0);
 }
 const q={...hard,...Model.presets[2],transit:300,laptop:9.25,modem:23.95,hotElec:1,heatElec:1,stock:43};
 for(let need of Object.values(Model.load(q))){
  let profile=Model.shape(q,need);assert(profile.every(v=>v>=0));near(sum(profile),need);
 }
 const subset=Model.simulate(q,w,2023,'hours');assert.equal(subset.hours.length,8760);
 assert.equal(subset.hours[0][0],'2023-01-01');assert.equal(subset.hours.at(-1)[0],'2023-12-31');
}
for(let i of [0,1,2]){
 const x=Model.simulate({...s,schedule:i,supply:28,bat:300},WEATHER[0]);
 assert.equal(x.power.days,[8,22,69][i]);
 assert.equal(x.nightHours,[0,96,317][i]);
 assert.equal(Math.ceil(x.peak/.8),[740,858,978][i]);
}
const refill=Model.backupWater(s,Model.simulate(s,WEATHER[0]));
assert.deepEqual(refill,{restore:160,litres:21900,packs:1825,total:3613500,monthly:100375});
for(const [supply,dry,expected] of [[20,0,0],[28,14,360],[20,14,840]]){
 const profile={...s,supply,dry};
 const backup=Model.backupWater(profile,Model.simulate(profile,WEATHER[0]));
 near(backup.litres,expected);
}
const criteria={allowHome0:1,allowMove0:1,allowMove1:1,cashCap:70,monthCap:8};
const opts=[{i:0,j:0,net:15,initial:70,month:8},{i:0,j:1,net:10,initial:71,month:7},{i:1,j:0,net:5,initial:1,month:1}];
assert.equal(Model.candidates(opts,criteria)[0].net,15);
assert.equal(Model.candidates(opts,{...criteria,cashCap:0})[0].net,10);
assert.equal(Model.candidates(opts,{...criteria,monthCap:7}).length,0);
assert.equal(Model.candidates(opts,{...criteria,allowHome1:1})[0].net,5);
const recorded=[{sun:200,used:180,inflow:10,water:12,wash:6},{sun:0,used:240,inflow:0,water:14,wash:5},{sun:300,used:210,inflow:30,water:10,wash:3}];
const log=Model.trial(recorded,{battery:720,tank:56,reserve:2});
assert.equal(log.used.avg,210);assert.equal(log.inflow.min,0);
assert.equal(log.netWater,4);assert.equal(log.netEnergy,-130);assert.equal(log.shortest,1);
assert.equal(Model.trial(recorded,{battery:719,tank:56,reserve:2}).shortest,0);
assert.equal(Model.trial(recorded,{tank:72,reserve:2}).shortest,null);
assert.equal(Model.trial([...recorded.slice(0,2),{...recorded[2],water:null}]).netWater,null);
assert.equal(Model.trial(recorded.slice(0,2)).sun,null);
assert.equal(Model.trial(recorded.map(row=>({...row,sun:0}))).netEnergy,-630);
assert.equal(ACTIONS.length,11);
for(const [id,i,,title,,steps] of ACTIONS){
 assert(GLYPHS[i],i);assert.equal(steps.length,3);assert(fs.statSync('guide/audio/'+id+'.mp3').size>10000,title);
}
assert.equal(FILMS.length,6);
for(const f of FILMS){
 assert(f.seconds>=60&&f.seconds<=180);
 let last=0;
 const vtt=fs.readFileSync('guide/films/'+f.id+'.vtt','utf8');
 for(const [a,b,t] of f.cues){
  assert(a>=last-.002&&b>a&&b<=f.seconds+.05&&vtt.includes(t));last=b;
 }
 assert(fs.statSync('guide/films/'+f.id+'.mp4').size>100000);
}
for(const [key,b] of Object.entries(BOOKS)){
 for(const match of b.html.matchAll(/(?:src|href)="([^"]*)"/g)){
  const target=match[1];
  if(target.startsWith('#read/'))assert(BOOKS[target.split('/')[1]],target);
  else if(!/^(#|https?:|tel:|mailto:)/i.test(target))assert(fs.existsSync(target.split('#')[0]),key+' → '+target);
 }
}
console.log('OK • 6 stations × 3 load profiles × 4 periods. Hourly and daily balances, outages, costs, local links, 11 audios and 6 caption sets.');
