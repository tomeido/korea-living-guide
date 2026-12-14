/* Pure functions. Wh is energy delivered to loads. L is litres. See method.md. */
(function(root){
'use strict';
const presets=[
 {name:'기본 비상',watts:120,bat:268,essential:20,laptop:0,modem:0,fridge:0,pump:0,standby:0,heater:0,fan:0,extra:0,clean:8,tank:72,grey:7,barrel:100,roof:10,hot:0,space:0},
 {name:'장기 절약',watts:400,bat:1024,essential:35,laptop:3,modem:3,fridge:0,pump:30,standby:15,heater:70,fan:30,extra:10,clean:20,tank:160,grey:10,barrel:250,roof:20,hot:8,space:12},
 {name:'편안한 생활',watts:1600,bat:4096,essential:45,laptop:6,modem:10,fridge:647,pump:50,standby:144,heater:175,fan:70,extra:35,clean:45,tank:360,grey:15,barrel:500,roof:32,hot:20,space:24}
];
const defaults={transit:0,schedule:1,keep:70,usable:80,supply:0,flush:1,catchpct:70,freeze:1,dark:0,dry:0,heatElec:0,hotElec:0,rise:30,rate:80,unit:100,stock:100,startRain:0};
const winter=m=>m>=11||m<=3;
function heat(s){
 const hot=s.hot*s.rise*1.163; // useful Wh per day
 const fuelHeat=(s.heatElec?0:s.space*151)+(s.hotElec?0:hot*.365);
 const fuelKwh=fuelHeat/(s.rate/100);
 return {hot,stored:fuelKwh,price:fuelKwh*s.unit};
}
function load(s){
 const base=s.essential+25*s.laptop+7*s.modem+s.fridge+s.standby+s.extra+(s.transit||0)+(s.hotElec?heat(s).hot:0);
 return {base,win:base+s.pump+s.heater+(s.heatElec?s.space*1000:0),sum:base+s.pump+s.fan,mid:base+s.pump};
}
// Distribute the same daily energy over 24 one-hour KST intervals.
// 0 is the historical daily balance. 1 and 2 move optional loads between day and evening.
function shape(s,need){
 const evening=s.schedule===2,hot=s.hotElec?heat(s).hot:0,move=s.transit||0;
 const fixed=need-(s.essential+s.laptop*25+s.modem*7+s.pump+hot+move);
 const profile=Array(24).fill(Math.max(0,fixed)/24);
 const add=(start,duration,watts)=>{
   for(let j=0;j<duration;j++)profile[(start+j+24)%24]+=Math.min(1,duration-j)*watts;
 };
 const when=h=>evening?23-Math.ceil(h):Math.ceil(12-h/2);
 add(6,1,s.essential/6); add(18,5,s.essential/6);
 add(when(s.laptop),s.laptop,25); add(when(s.modem),s.modem,7);
 add(evening?19:11,2,move/2);
 add(12,1,s.pump+hot);
 return profile;
}
function dayStats(){
 return {count:0,pv:0,need:0,rain:0,runoff:0,spill:0,clip:0,power:0,water:0,wash:0,pump:0,gap:0,ice:0};
}
const track=()=>({days:0,run:0,max:0,first:'',worst:'',amount:0});
function record(o,amount,day){
 if(amount>1e-7){
   o.days++;o.amount+=amount;o.run++;
   if(o.run>o.max){o.max=o.run;o.worst=day}
   if(!o.first)o.first=day;
 }else o.run=0;
}
function simulate(s,w,year=0,details=false){
 const start=year?(year-2021)*365:0, end=year?start+365:1095;
 const cap=s.bat*s.usable/100,ld=load(s);
 let energy=cap*s.stock/100,drink=s.tank,wet=s.barrel*s.startRain/100;
 const months=Array.from({length:12},dayStats);
 const power=track(),water=track(),wash=track(),cloud=track(),dry=track(),off=track();
 // Net draw since a full store. The peak is the least usable capacity
 // for this particular sequence with a full start, before rounding.
 let draw=0,peak=0,waterDraw=0,waterPeak=0,pvBalance=0,drinkBalance=0;
 const hourly=s.schedule===1||s.schedule===2,profiles=new Map(),hours=[];
 if(hourly)for(const need of [ld.win,ld.sum,ld.mid])profiles.set(need,shape(s,need));
 let firstHour='',shortHours=0,nightHours=0;
 let out=[], min=cap,loss=0,over=0,waterWaste=0,simultaneous=0;
 for(let i=start;i<end;i++){
  const date=new Date(Date.UTC(2021,0,i+1)),day=date.toISOString().slice(0,10);
  const m=date.getUTCMonth()+1,k=months[m-1],d=i%365-14;
  const need=winter(m)?ld.win:(m>=6&&m<=9)?ld.sum:ld.mid;
  const pv=(d>=0&&d<s.dark)?0:w.pv[i]*s.watts/1000*s.keep/100*.85;
  // The fixed daily pump allowance stays in the load, even if a supply outage occurs.
  let deficit=0,clip=0,weight=0;
  const profile=profiles.get(need);
  if(hourly)for(let h=0;h<24;h++)weight+=w.pv100[i*24+h];
  for(let h=0;h<(hourly?24:1);h++){
   // Normalize the hourly shape to the very same rounded daily total.
   const sun=hourly?(weight?pv*w.pv100[i*24+h]/weight:0):pv, demand=hourly?profile[h]:need;
   const have=energy+sun,short=Math.max(0,demand-have),spill=Math.max(0,have-demand-cap);
   energy=Math.min(cap,Math.max(0,have-demand));
   min=Math.min(min,energy);deficit+=short;clip+=spill;
   draw=Math.max(0,draw+demand-sun);peak=Math.max(peak,draw);
   if(hourly&&short>1e-7){
    shortHours++;if(h>=18||h<6)nightHours++;
    if(!firstHour)firstHour=day+' '+String(h).padStart(2,'0')+'시';
   }
   if(hourly&&details==='hours')hours.push([day,h,sun,demand,energy,short,spill]);
  }
  // With an electric pump a day with any power shortfall supplies no water.
  const blocked=s.pump>0 && deficit>1e-7;
  const supply=blocked||(d>=0&&d<s.dry)?0:s.supply;
  waterDraw=Math.max(0,waterDraw+s.clean-supply);waterPeak=Math.max(waterPeak,waterDraw);
  pvBalance+=pv-need;drinkBalance+=supply-s.clean;
  const waterDef=Math.max(0,s.clean-drink-supply);
  waterWaste+=Math.max(0,drink+supply-s.clean-s.tank);
  drink=Math.min(s.tank,Math.max(0,drink+supply-s.clean));
  const precip=w.mm10[i]/10, freezing=s.freeze&&(m===12||m<=2);
  const captured=freezing||(d>=0&&d<s.dry)?0:Math.max(0,precip-s.flush)*s.roof*s.catchpct/100;
  const spill=Math.max(0,wet+captured-s.barrel);
  wet=Math.min(s.barrel,wet+captured);
  const washDef=Math.max(0,s.grey-wet);
  wet=Math.max(0,wet-s.grey);
  k.count++; k.pv+=pv;k.need+=need;k.rain+=precip;k.runoff+=captured;k.spill+=spill;k.clip+=clip;
  if(deficit>1e-7)k.power++;
  if(waterDef>1e-7)k.water++;
  if(washDef>1e-7)k.wash++;
  if(blocked)k.pump++;
  if(freezing)k.ice++;
  if(deficit>1e-7&&waterDef>1e-7)simultaneous++;
  loss+=clip;over+=spill;
  record(power,deficit,day);record(water,waterDef,day);record(wash,washDef,day);
  record(cloud,need-pv,day);record(dry,captured===0?1:0,day);record(off,supply===0?1:0,day);
  if(details)out.push([day,pv,need,energy,deficit,clip,supply,drink,waterDef,precip,captured,wet,spill,washDef]);
 }
 return {peak,waterPeak,pvBalance,drinkBalance,finalWater:drink,months,power,water,wash,cloud,dry,off,cap,ld,min,loss,over,waterWaste,simultaneous,days:end-start,rows:out,heat:heat(s),firstHour,shortHours,nightHours,hours};
}
// Three observed days only. Unknown values must never be interpreted as zero.
function trial(rows,stock={}){
 const present=x=>Number.isFinite(x)&&x>=0;
 const collect=k=>{
  const v=rows.map(row=>row[k]);
  if(v.length!==3||!v.every(present))return null;
  const total=v.reduce((a,b)=>a+b,0);
  return {total,avg:total/3,min:Math.min(...v),max:Math.max(...v)};
 };
 const net=(gain,cost)=>gain&&cost?gain.total-cost.total:null;
 const margin=(amount,demand)=>{
  if(!present(amount)||!demand||!demand.max||!present(stock.reserve))return null;
  const have=Math.floor(amount/demand.max+1e-9);
  return {have,left:Math.max(0,have-stock.reserve),below:have<stock.reserve};
 };
 const sun=collect('sun'),used=collect('used'),inflow=collect('inflow'),water=collect('water'),wash=collect('wash');
 const days=[margin(stock.battery,used),margin(stock.tank,water)];
 return {sun,used,inflow,water,wash,netEnergy:net(sun,used),netWater:net(inflow,water),days,
         shortest:days.every(Boolean)?Math.min(...days.map(o=>o.left)):null};
}
// Cost proxy for exactly covering shortfalls and returning the tank to the original level.
// Round up once for the full horizon. The first full tank, delivery and grey water are separate.
function backupWater(s,result,price=1980){
 const restore=Math.max(0,s.tank-result.finalWater);
 const litres=result.water.amount+restore,packs=Math.max(0,Math.ceil((litres-1e-7)/12));
 const total=packs*price,monthly=total/(result.days/365*12);
 return {restore,litres,packs,total,monthly};
}
function budget(s){
 const first=s.deposit+s.land+s.house+s.works+s.gear+s.move+s.tax+s.vehicle;
 const month=s.rent+s.living+s.fuel+s.travel+s.consumables+s.saved+(s.waterFee||0);
 const gross=first+month*36+s.end;
 return {first,month,gross,net:gross-s.refund-s.resale+s.already,noSale:gross-s.refund+s.already,initial:first+month,stress:gross-s.refund-s.resale+s.already+.2*(gross-s.deposit)};
}
function candidates(options,criteria){
 // Only the checked houses and transport are eligible. Cash includes month one.
 return options.filter(q=>criteria['allowHome'+q.i]&&criteria['allowMove'+q.j]&&
   (!criteria.cashCap||q.initial<=criteria.cashCap+1e-7)&&(!criteria.monthCap||q.month<=criteria.monthCap+1e-7))
   .sort((a,b)=>a.net-b.net||a.initial-b.initial||a.month-b.month);
}
root.Model={presets,defaults,simulate,heat,load,budget,shape,trial,backupWater,candidates};
})(typeof window!=='undefined'?window:globalThis);
