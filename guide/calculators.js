'use strict';
const Calcs=(()=>{
 const intro=(t,d)=>heading(t,d,['tools','계산기']);
 const stat=(label,num,caption='',bad=false)=>'<div class="summary-card'+(bad?' bad':'')+'"><span>'+label+'</span><b>'+num+'</b>'+(caption?'<small>'+caption+'</small>':'')+'</div>';
 const stats=(items,triplet=false)=>'<div class="stat-grid'+(triplet?' triplet':'')+'">'+items.join('')+'</div>';
 const seg=(id,a,idx)=>'<div class="seg" id="'+id+'">'+a.map((t,i)=>'<button type="button" data-i="'+i+'" aria-pressed="'+(idx===i)+'">'+t+'</button>').join('')+'</div>';
 function segment(id,fn){
  const list=$$('#'+id+' button');list.forEach((b,i)=>b.onclick=()=>{list.forEach(n=>n.setAttribute('aria-pressed',n===b?'true':'false'));fn(i)});
 }
 const field=(s,[k,t,limit=1000000,low=0,step='any'])=>'<label class="field" for="'+k+'">'+t+'<input id="'+k+'" type="number" name="'+k+'" min="'+low+'" max="'+limit+'" step="'+step+'" required value="'+s[k]+'" inputmode="'+(step===1?'numeric':'decimal')+'"></label>';
 const fields=(s,items)=>'<div class="field-grid">'+items.map(f=>field(s,f)).join('')+'</div>';
 const select=(k,t,list,idx=0)=>'<label class="field" for="'+k+'">'+t+'<select id="'+k+'" name="'+k+'">'+choices(list,idx)+'</select></label>';
 const opt=(k,t,v)=>'<label class="check"><input id="'+k+'" type="checkbox" name="'+k+'"'+(v?' checked':'')+'><span>'+t+'</span></label>';
 const readForm=el=>Object.fromEntries($$('input,select',el).map(t=>[t.name,t.type==='checkbox'?Number(t.checked):Number(t.value)]));
 const status=(str)=>'<div role="status" class="sr-only">'+str+'</div>';
 function validate(el,dest){
  const first=$$('input',el).find(e=>!e.validity.valid);
  if(first){
   dest.innerHTML=notice('입력값을 확인하세요',esc(first.parentNode.textContent)+' 항목에 '+first.min+'~'+nf(first.max)+' 범위의 '+(first.step==='1'?'정수':'숫자')+'를 넣으세요.',true);
   return false;
  }
  return true;
 }
 const focusPanel=el=>{el.tabIndex=-1;el.focus({preventScroll:true});el.scrollIntoView({block:'start'})};
 const jump=()=>focusPanel($('#outcome'));
 function shortcuts(fields,out){
  const head=$('.title-area');
  if(!head||!fields||!out)return;
  head.insertAdjacentHTML('afterend','<div class="small-jump noprint">'+act('quickResult','계산 결과로 바로 가기','ArrowDown')+'</div>');
  out.insertAdjacentHTML('afterend','<div class="small-jump noprint">'+act('quickInputs','입력으로 돌아가기','ArrowUp')+'</div>');
  $('#quickResult').onclick=()=>focusPanel(out);
  $('#quickInputs').onclick=()=>focusPanel(fields);
 }
 const periods=[1,3,7,30];
 const basics=[
  '위험별 대피 장소와 걸어 나갈 길을 확인했다.',
  '내 주소·가까운 표지·지인 연락처를 종이에 적었다.',
  '밀봉 생수와 기타 안전한 물을 용도별로 나눴다.',
  '손전등, 전화 충전, 라디오와 상비품을 확인했다.',
  '개인 처방약·안경·보청기 등 매일 필요한 것을 챙겼다.',
  '가열 없이 먹는 식품과 비누, 화장실 대책이 있다.',
  '난방과 배기, 경보기, 떠날 기준을 확인했다.'
 ];
 const extras=[
  ['오늘 밤 사용할 마른 옷과 침구를 꺼냈다.'],
  ['오늘부터 사흘치 한 끼 분량을 따로 확인했다.','통신이 끊길 때 만날 곳과 시각을 정했다.'],
  ['일주일 안에 다시 급수받을 곳을 확인했다.','약과 위생용품의 보충일, 봉투 수거처를 확인했다.','사흘 동안 실제 물과 전기를 기록했다.'],
  ['겨울과 가뭄에도 쓸 수 있는 수원의 검사·사용권을 확인했다.','식량·약·연료·배변봉투를 보충하고 폐기할 경로가 있다.','물·전기·관리를 대신할 수단과 떠날 곳이 있다.','눈·산불·침수로 길이 끊길 때의 연락 방법을 정했다.']
 ];
 const testCols=[['sun','모은 전기','Wh'],['used','쓴 전기','Wh'],['inflow','보충한 안전수','L'],['water','쓴 안전수','L'],['wash','쓴 청소수','L']];
 const dayNames=['첫날','둘째 날','셋째 날'];
 const marginCols=[['battery','지금 사용 가능한 전기','Wh'],['tank','지금 남은 안전수','L'],['reserve','빼놓을 여유','일']];
 function trial(){
   const stored=restore('measure',{})||{};
   const entry=([k,t,u],i='')=>{
    const id='t_'+k+i,v=Object.hasOwn(stored,id)?stored[id]:(k==='reserve'?2:'');
    const max=u==='일'?365:u==='L'?50000:500000;
    return '<label class="field" for="'+id+'"><span>'+t+' ('+u+')</span><input type="number" name="'+id+'" id="'+id+'" inputmode="'+(k==='reserve'?'numeric':'decimal')+'" aria-label="'+(i!==''?dayNames[i]+' ':'')+t+' ('+u+')" min="0" max="'+max+'" step="'+(k==='reserve'?1:'any')+'" value="'+(Number.isFinite(v)&&v>=0?v:'')+'"></label>';
   };
   return intro('집에서 해 보는 사흘 시험','지금 사는 안전한 집에서 전기와 수도를 그대로 쓰며 기록하세요. 의료·난방·위생·비상 연락을 끊거나 혼자 고립되는 시험은 하지 마세요.')+
    '<div class="toolbar">'+btn('#read/field-trial','시험 순서','BookOpen')+act('print','기록표 인쇄','Printer')+'</div>'+
    '<div id="trialForm"><h2>1. 같은 시각에 하루치 기록하기</h2>'+
    '<p>모르면 빈칸으로 두고, 실제로 없었을 때만 0을 넣으세요. 하루는 24시간입니다. Wh는 기기에 전달할 수 있는 전기량, L는 물의 양입니다.</p>'+
    '<div class="trial-days">'+dayNames.map((name,i)=>'<fieldset class="panel"><legend>'+name+'</legend>'+testCols.map(f=>entry(f,i)).join('')+'</fieldset>').join('')+'</div>'+
    '<p class="hint">전기는 충전 손실을 뺀 같은 기준으로 비교하세요. 입력 전력만 알면 ‘모은 전기’는 비워 두세요. 쓴 전기에는 다른 전원으로 보충해 쓴 양도 넣습니다. 보충한 안전수는 검사·처리와 사용 권한을 확인한 물과 밀봉 생수만 셉니다. 빗물은 청소용입니다.</p>'+
    '<h2>2. 보충이 끊긴 경우를 따져 보기</h2><p>현재 잔량을 따로 확인합니다. 표시 용량과 실제 남은 양은 다릅니다. 여유 2일은 계산 예시입니다. 보급·이동 시간과 날씨를 반영하세요.</p>'+
    '<div class="trial-days reserve">'+marginCols.map(f=>entry(f)).join('')+'</div></div>'+
    '<div class="results" id="recordResult"></div><div class="toolbar">'+act('trialCsv','사흘 기록 CSV','FileDown','green')+act('eraseTrial','기록 지우기','RotateCcw')+'<button type="button" class="btn plain" id="cancelTrial" hidden>취소</button></div>'+
    '<p class="hint" id="trialSave" role="status">기록은 이 브라우저에만 저장됩니다. 공용 기기에서는 다 쓴 뒤 지우세요.</p>'+
    notice('사흘 기록만으로 겨울을 판단할 수 없습니다.','이 자료는 비축 확인용입니다. 재난문자와 현장 지시가 우선입니다. 난방·의료·안전한 물·통신이 위태롭거나 길이 막힐 위험이 있으면 계산한 날까지 기다리지 마세요.',true)+
    section('다음에 해 볼 일',cards([toolList[0],['#read/energy','Sun','전기 사용량 다시 보기','잰 값은 기존 항목과 중복해서 더하지 않기'],['#read/safe-water','Droplets','물의 용도와 보충량','갈수기·겨울 공급량 확인'],toolList[3]],'pairs'));
 }
 function initTrial(){
  const root=$('#trialForm'),out=$('#recordResult'),erase=$('#eraseTrial'),cancel=$('#cancelTrial');
  const unit=(n,u)=>n===null?'미기록':nf(n,2)+u;
  const signed=(n,u)=>n===null?'미기록':Math.abs(n)<1e-7?'같음':unit(Math.abs(n),u)+(n>0?' 더 모음':' 더 사용');
  const hide=()=>{cancel.hidden=true;$('span',erase).textContent='기록 지우기'};
  const paint=(persist=false)=>{
   if(!validate(root,out)){$('#trialCsv').disabled=true;$('#trialSave').textContent='앞서 저장한 값은 그대로입니다. 입력 범위를 확인하세요.';return}
   $('#trialCsv').disabled=false;
   const vals=Object.fromEntries($$('input',root).map(t=>[t.id,t.value===''?null:Number(t.value)]));
   if(persist)$('#trialSave').textContent=save('measure',vals)?'이 브라우저에만 저장했습니다. 공용 기기에서는 다 쓴 뒤 지우세요.':'저장이 제한됩니다. CSV 또는 인쇄로 보관하세요.';
   const row=(cols,i='')=>Object.fromEntries(cols.map(([k])=>[k,vals['t_'+k+i]]));
   const days=dayNames.map((d,i)=>row(testCols,i)),stock=row(marginCols),r=Model.trial(days,stock);
   const measured=k=>days.filter(day=>day[k]!==null).length;
   const result=(k,u)=>r[k]?unit(r[k].max,u):measured(k)?measured(k)+'일 입력':'미입력';
   const left=r.days.map((v,i)=>v?(i?'안전수 ':'전기 ')+nf(v.have)+'일분'+(v.below?' (여유보다 적음)':''):'').filter(Boolean);
   const text=r.shortest===null?'쓴 전기와 안전수를 사흘간 기록하고 현재 잔량과 여유 일수를 넣으면, 여유를 빼고 며칠치가 남는지 보입니다. 하루 사용량이 모두 0이면 계산하지 않습니다.':
    '보충이 전혀 없고 매일 가장 많이 쓴 날만큼 쓸 때, '+left.join(' · ')+'입니다. 각각 '+nf(stock.reserve)+'일을 남겨 두고 둘 중 짧은 쪽을 봅니다. 식량·연료·약은 별도입니다.';
   out.innerHTML='<h2>3. 가장 많이 쓴 날 확인하기</h2>'+stats([stat('하루 전기',result('used','Wh'),'사흘 합계 차이 · '+signed(r.netEnergy,'Wh')),stat('하루 안전수',result('water','L'),'사흘 합계 차이 · '+signed(r.netWater,'L')),stat('하루 청소수',result('wash','L'),'안전수와 별도')],true)+
   '<div role="status">'+notice(r.shortest===null?'입력한 항목부터 확인합니다':r.shortest?'여유를 빼면 '+nf(r.shortest)+'일분입니다':'남길 여유를 먼저 확인하세요',text,r.shortest===0)+'</div>'+
   '<p class="hint">합계 차이는 모은 양에서 쓴 양을 뺀 값입니다. 실제 잔량은 넘치거나 버린 양 때문에 다를 수 있습니다. 사흘이 채워진 항목만 계산합니다. 소수점 아래 둘째 자리까지 표시합니다.</p>';
   $('#trialCsv').onclick=()=>csv('사흘-사용기록',[
      ['항목','단위',...dayNames,'합계','평균','최대'],...testCols.map(([k,t,u])=>[t,u,...days.map(d=>d[k]??''),r[k]?.total??'',r[k]?.avg??'',r[k]?.max??'']),
      [],['마지막 잔량과 여유','단위','값'],...marginCols.map(([k,t,u])=>[t,u,stock[k]??'']),
      ['여유를 뺀 전기와 안전수 중 짧은 쪽','일',r.shortest??''],['단순 비교용입니다. 재난문자와 현장 지시를 따르세요.']]);
  };
  shortcuts(root,out);
  root.oninput=()=>{hide();paint(true)};
  cancel.onclick=()=>{hide();erase.focus()};
  erase.onclick=()=>{
   if(cancel.hidden){cancel.hidden=false;$('span',erase).textContent='사흘 기록 모두 삭제';return}
   hide();$$('input',root).forEach(t=>t.value=t.id==='t_reserve'?'2':'');paint(true);
  };
  paint();
 }
 function paperJournal(){
  return '<section class="paper-journal"><h2>사흘 실측표</h2><p>전기와 수도, 난방과 통신을 유지한 채 매일 같은 시간에 기록하세요. 모르면 비워 두고, 실제로 없을 때만 0을 씁니다. 청소수는 마실 물과 따로 셉니다.</p>'+
    '<table><thead><tr><th>같은 기준으로 비교</th><th>첫날</th><th>둘째 날</th><th>셋째 날</th></tr></thead><tbody>'+
    ['날짜 · 날씨 · 그늘','모은 전기 / 쓴 전기 (Wh)','하루 끝 배터리 잔량 (Wh)','보충한 안전수 / 쓴 안전수 (L)','하루 끝 안전수 잔량 (L)','쓴 청소수 (L)','난방 연료 · 식량 · 약 잔여일','다음 보급과 이동 시간'].map(t=>'<tr><th>'+t+'</th><td></td><td></td><td></td></tr>').join('')+
    '</tbody></table><p>사용 가능 잔량을 하루 최대 사용량으로 나누면 보충이 없을 때의 대략적인 일수가 나옵니다. 이동·대체 보급에 걸릴 시간을 남겨 두세요. 웹의 ‘사흘 사용 기록’에서도 계산할 수 있습니다.</p>'+
    '<p><b>위험할 때는 계산한 일수까지 기다리지 마세요.</b> 재난문자와 현장 지시를 먼저 따르세요.</p></section>';
 }
 function pack(){
 return intro('며칠치를 준비할까요?','성인 한 사람이 안전한 집에 머무는 경우입니다. 대피할 때 집에 둔 비축품을 전부 짊어지지 마세요.')+seg('days',['24시간','72시간','7일','30일'],1)+
 '<div class="calc-grid"><div class="panel"><div id="quantities"></div></div><div class="panel"><h2>내 준비 상태</h2><p id="done" role="status"></p><div id="checks" class="checklist"></div><div class="toolbar">'+act('clearPack','이 기간 초기화','RotateCcw')+act('print','인쇄','Printer')+'</div><p class="hint" id="stored">선택한 기간마다 이 브라우저에만 기록됩니다.</p></div></div>'+
 section('다음 단계',cards([['#read/food','ShoppingBasket','장보기와 화장실','불 없이 먹는 하루와 수거 방법'],['#read/safe-water','Droplets','급수와 정수','세 통을 따로 관리하기'],toolList[6],['guide/print/first.pdf','Printer','냉장고용 한 장 행동표','주소와 연락처 적기']],'pairs'));
 }
 function initPack(){
  function build(i){
   const days=periods[i],sum=[...basics,...extras[i]],k='check'+days;
   $('#quantities').innerHTML='<h2>'+days+'일 동안 쓸 양의 예</h2>'+stats([
    stat('마시기와 음식',days*4+'L','하루 4L'),
    stat('손·식기·양치',days*4+'L','하루 4L · 안전한 물'),
    stat('청소 전용',days*7+'L','별도 통 · 마시지 않기'),
    stat('전화와 조명',days*20+'Wh','하루 출력 20Wh 가정'),
    stat('비상 화장실',days*5+'회분','사용·보관·수거 확인'),
    stat('바로 먹는 식사',days*3+'끼','개인별 음식·양 조절')])+
    '<p><b>안전한 물 '+days*8+'L</b>와 청소 전용 '+days*7+'L를 따로 둡니다. 안전한 물만 2L 생수로 준비하면 '+days*4+'병입니다. 청소수까지 합치면 물만 약 '+days*15+'kg입니다.</p>'+
    notice(i===3?'보급과 처리가 되는지 먼저 확인하세요.':'대피할 때는 이동이 먼저입니다.',i===3?'한 달치 물을 한곳에 쌓기 전에 수원·바닥 하중·위생과 오수 처리를 확인합니다.':'연락 수단과 필요한 약을 가까이 두세요. 물건을 챙기느라 대피를 늦추지 마세요.',true)+
    fold('물과 예산 가정','<p>식품 8,800원, 배변봉투·응고제 2,500원을 하루씩 가정하면 합계 <b>'+nf(days*11300)+'원</b>입니다. 물, 열원, 배달과 수거 비용은 별도입니다.</p><p>하루 8L와 7L로 나눈 값은 이 안내서의 임시 예산입니다. <a href="https://www.who.int/teams/environment-climate-change-and-health/water-sanitation-and-health/environmental-health-in-emergencies/humanitarian-emergencies">WHO의 비상 용수 참고량</a>은 개인의 음용 처방이나 청소수로 대체해도 좋다는 기준이 아닙니다. 더위·질환·활동량에 맞춰 안전한 물을 늘리세요. 일반 세탁·샤워·수세식 변기용 물은 빠졌습니다.</p>');
   const checked=restore(k,[]);
   $('#checks').innerHTML=sum.map((t,j)=>opt('c'+j,t,checked[j])).join('');
   const progress=(persist=false)=>{
    const vals=$$('#checks input').map(n=>n.checked);
    $('#done').textContent=days+'일 준비 · '+sum.length+'개 중 '+vals.filter(Boolean).length+'개 확인';
    if(persist&&!save(k,vals))$('#stored').textContent='이 기기에서 저장이 제한됩니다. 필요한 경우 인쇄하세요.';
   };
   $('#checks').onchange=()=>progress(true);progress();
   $('#clearPack').onclick=()=>{$$('#checks input').forEach(n=>n.checked=false);progress(true)};
  }
  segment('days',build);build(1);
 }
 const gates=[
 ['합법적인 상시 거주','건축물대장·등기·사용 권리·도로·공사 동의'],
 ['재해와 대피','산사태·침수·산불 위험과 위험별 탈출 경로 확인'],
 ['마시는 물','검사 결과, 갈수기·겨울 수량, 펌프가 멈출 때의 대안'],
 ['난방·온수·오수','연료 조달과 배기·동파·개인하수처리 점검'],
 ['구조·의료 접근','제설·차량 진입·연락 수단·필수 의약품']
 ];
 const likes=[
 ['조용함','평일 낮, 주말과 저녁의 도로·기계·축사 소리'],
 ['사생활','창문과 현관 시선, 원치 않는 방문과 공동 관리 부담'],
 ['겨울 일조','산과 나무 그늘, 남향 창·태양광 설치 가능 위치'],
 ['혼자 하는 관리','물 운반, 마당·지붕·배수·벌레·결로 관리'],
 ['이동과 보급','장보기·택배 하차·연료 배달·자전거 안전 경로'],
 ['작업과 휴식','통신·책상·잠자리와 목욕·수납 여건']
 ];
 const gateValues=[[0,'미확인'],[1,'충족'],[2,'위험·불가']];
 const likeValues=[[0,'미확인'],[1,'불편'],[2,'보통'],[3,'좋음']];
 function sites(){
  const old=restore('sites',{});
  const group=(list,k,opts)=>'<div class="sites-row sites-head"><strong>현장에서 확인할 것</strong><b>가 집</b><b>나 집</b></div>'+list.map(([t,m],j)=>'<div class="sites-row"><div><b>'+t+'</b><small>'+m+'</small></div>'+['가','나'].map((name,i)=>{
     const key=k+i+'_'+j;
     return '<label><span>'+name+' 집</span><select name="'+key+'" aria-label="'+name+' 집 '+t+'">'+choices(opts,old[key]||0)+'</select></label>';
  }).join('')+'</div>').join('');
  return intro('산촌집 두 곳 비교','집 이름과 주소는 적지 않습니다. 두 곳을 가 집, 나 집으로 정하고 확인한 만큼만 표시하세요.')+
   '<div id="siteReport"></div><div class="box" id="siteForm"><h2>1. 먼저 통과해야 할 조건</h2><p>하나라도 위험하거나 확인하지 못했다면 점수가 아무리 좋아도 계약을 보류합니다.</p>'+group(gates,'g',gateValues)+'<h2 style="margin-top:1.45rem">2. 나에게 편안한 집</h2><p>불편 1점, 보통 2점, 좋음 3점입니다. 여섯 가지를 전부 확인했을 때만 합산합니다.</p>'+group(likes,'l',likeValues)+'</div>'+
   '<div id="siteBottom"></div><div class="toolbar">'+act('sitesCsv','점검표 CSV','FileDown','green')+act('print','인쇄','Printer')+act('resetSites','선택 초기화','RotateCcw')+'</div><p class="hint" id="siteStatus">이 브라우저에 선택만 저장합니다. 이 표는 안전 진단이나 인허가 판정이 아닙니다.</p>'+
   section('다음 확인',cards([['#read/land','MapPinned','주택과 토지 확인','지역 사례와 지도'],toolList[2]],'pairs'));
 }
 function initSites(){
  const el=$('#siteForm');
  function paint(saveNow){
    const s=readForm(el);
    if(saveNow&&!save('sites',s))$('#siteStatus').textContent='기기의 저장 제한으로 다시 열면 사라질 수 있습니다. CSV로 보관하세요.';
    let cards=[],remarks=[],totals=[];
    for(let i of [0,1]){
     const name=i?'나 집':'가 집';
     const fail=gates.filter((g,j)=>s['g'+i+'_'+j]===2),todo=gates.filter((g,j)=>!s['g'+i+'_'+j]);
     let score=likes.map((g,j)=>s['l'+i+'_'+j]);
     let total=score.every(Boolean)?score.reduce((a,b)=>a+b,0):0;
     totals[i]=fail.length||todo.length?0:total;
     cards.push(stat(name,fail.length?'위험 · 보류':todo.length?'확인 필요':'필수 확인 완료','필수 '+(5-todo.length-fail.length)+'/5 · '+(total?'선호 '+total+'/18점':'선호 '+score.filter(Boolean).length+'/6 확인'),!!fail.length));
     if(fail.length||todo.length)remarks.push(name+'에서 '+(fail.length?'위험한 항목은 ':'먼저 볼 것은 ')+(fail.length?fail:todo).map(v=>v[0]).join(', ')+'입니다.');
    }
    if(totals.every(Boolean))remarks.push(totals[0]===totals[1]?'선호 점수가 같습니다. 3년 순비용과 가장 불편한 계절을 비교하세요.':(totals[0]>totals[1]?'가 집':'나 집')+'의 선호 점수가 더 높습니다. 수리 견적과 이동비를 다시 확인하세요.');
    $('#siteReport').innerHTML=stats(cards)+status(remarks.join(' '));
    $('#siteBottom').innerHTML=stats(cards)+(remarks.length?notice('다음에 확인할 것',remarks.join(' ')):'<p>남은 선호 항목을 확인하세요.</p>');
  }
  el.onchange=()=>paint(true);paint(false);
  $('#resetSites').onclick=()=>{$$('select',el).forEach(node=>node.value='0');paint(true)};
  $('#sitesCsv').onclick=()=>{let s=readForm(el);csv('산촌집-현장점검',[['종류','질문','가 집','나 집','살펴볼 점'],...[...gates,...likes].map(([t,q],idx)=>{
    let g=idx<gates.length,k=g?'g':'l',j=g?idx:idx-gates.length;
    return [g?'필수':'선호',t,...[0,1].map(i=>(g?gateValues:likeValues)[s[k+i+'_'+j]][1]),q]})])};
 }
 // Keep valid entries while navigating within this tab. No price or load data is stored on disk.
 let simDraft=null,costDraft=null;
 const timeOptions=['하루 합계만 · 수첩 기준','시간별 · 낮에 사용','시간별 · 저녁에 사용'];
 const base = idx=>({...Model.defaults,...Model.presets[idx]});
 function simForm(s){
 return '<h2>1. 생활 수준과 장소</h2>'+seg('mode',Model.presets.map(p=>p.name),1)+
 '<div class="field-grid">'+select('area','비교 지역',WEATHER.map((w,i)=>[i,w.name]))+select('year','시험 기간',[[0,'3년 연속'],[2021,'2021년'],[2022,'2022년'],[2023,'2023년']])+'</div>'+
 select('schedule','노트북·통신·이동 충전 시간',timeOptions.map((t,i)=>[i,t]),s.schedule)+
 select('transit','이동수단 충전 · 월 200km 가정',[[0,'별도 충전 없음'],[80,'전기자전거 +80Wh/일'],[300,'전기스쿠터 +300Wh/일']])+
 '<p class="hint">거리나 기기가 다르면 ‘별도 충전 없음’을 고르고 아래 기타 항목에 실측한 하루 충전량을 더하세요.</p>'+
 '<h2>2. 가장 중요한 네 가지</h2>'+fields(s,[['watts','패널 합계 (W)',50000],['bat','배터리 (Wh)',500000],['clean','안전수 사용 (L/일)',2000,1],['supply','확인한 보충 (L/일)',5000]])+
 '<p class="hint">취수 권리와 수질·건기 유량이 확인되지 않으면 보충은 0으로 두세요. 생활 수준을 바꾸면 장비와 사용량이 예시로 바뀝니다.</p>'+
 '<div class="toolbar">'+act('verified','하루 사용량만큼 공급 가정','Droplets')+'</div>'+
 fold('전기 사용량과 그늘 조정',fields(s,[['keep','현장 발전 비율 (%)',100],['usable','배터리 사용 가능 (%)',100],['stock','처음 충전율 (%)',100],['essential','전화·조명 (Wh/일)',5000],['laptop','노트북 25W (시간/일)',24],['modem','통신 7W (시간/일)',24],['fridge','냉장고 (Wh/일)',50000],['pump','펌프 (Wh/일)',50000],['standby','대기 전력 (Wh/일)',50000],['heater','겨울 제어·순환 (Wh/일)',50000],['fan','여름 환기 등 (Wh/일)',50000],['extra','기타·이동 (Wh/일)',100000]])+'<p class="hint">펌프가 전기를 쓰지 않으면 0을 넣으세요. 한 번에 켤 수 있는 기기의 최대 출력은 별도입니다.</p>')+
 fold('물통과 빗물 모으기',fields(s,[['tank','안전수 저장·초기량 (L)',20000],['grey','청소수 사용 (L/일)',2000],['barrel','청소수 탱크 (L)',50000],['startRain','처음 청소수 잔량 (%)',100],['roof','집수면 (㎡)',1000],['flush','매일 버리는 첫물 (mm)',100],['catchpct','회수 비율 (%)',100]])+opt('freeze','12~2월 빗물 받지 않기',true)+'<p class="hint">청소수는 비음용 전용입니다. 겨울에도 탱크에 남은 물은 얼지 않게 보호된다고 가정합니다.</p>')+
 fold('온수와 난방을 전기로 바꾼다면',fields(s,[['hot','온수 (L/일)',2000],['rise','물 온도 차이 (℃)',90],['space','겨울 방에 줄 열 (kWh/일)',500],['rate','연료 열효율 (%)',100,1],['unit','연료 열량 단가 (원/kWh)',10000]])+opt('hotElec','온수에 전기 사용',false)+opt('heatElec','겨울 방 난방에 전기 사용',false)+'<p class="hint">온수는 하루 안전수에 포함됩니다. 전기식은 열손실 없는 저항 가열로 단순화합니다. 기본 비상의 열량 0은 미산정입니다.</p>')+
 fold('눈·가뭄이 길어지면',fields(s,[['dark','발전 중지 (일)',350,0,1],['dry','급수·집수 중지 (일)',350,0,1]])+'<p class="hint">선택한 매년 1월 15일부터 정한 일수만큼 반복합니다. 다음 해에도 남은 양은 그대로 이어집니다.</p>')+
 '<div class="toolbar">'+act('tryWeek','7일 무발전 · 14일 단수','Snowflake')+act('undo','초깃값','RotateCcw')+'</div><div class="toolbar" style="margin-top:.7rem">'+act('runSim','결과 보기','ChartColumn','green')+'</div>';
 }
 function sim(){
   return intro('전기와 물은 며칠 버틸까요?','2021~2023년의 지역별 발전 모의값과 강수 관측값을 씁니다. 전기는 시간별, 물은 하루씩 시험합니다. 같은 탭에서는 글을 읽고 와도 계산한 조건이 남습니다.')+
    '<div class="calc-grid"><div class="fields" id="inputSim">'+simForm(base(1))+'</div><div class="results" id="outcome" tabindex="-1"></div></div>'+
    section('가정을 실제 기록으로 바꾸기',cards([toolList[6],['#read/field-trial','ListChecks','사흘 시험 순서','준비물과 중단 조건'],['#read/method','Database','자료와 계산식','사용한 기상 자료와 한계'],['#read/safe-water','Droplets','마실 물부터 확인','검사·비축과 재충전'],['#read/energy','Zap','전력 장부','기기별 사용량 재기'],['#read/winter','ThermometerSnowflake','난방·온수','열원과 소비량']],'pairs'));
 }
 function simOutput(s,w,o){
   const {power:p,water:a,wash:v,ld,heat:h}=o,hi=Math.max(ld.win,ld.sum,ld.mid);
   const time=(stored,daily)=>daily?nf(stored/daily,1)+'일':'사용량 0';
   const statFor=(t,d)=>stat(t,nf(d.days)+'일 부족',d.days?'처음 '+d.first+' · 최장 '+d.max+'일':'계산상 부족 없음',d.days>0);
   const outside=Model.backupWater(s,o);
   const extra=s.supply-s.clean;
   const refill=extra>0?'펌프가 정상이고 보충량이 유지되면, 빈 안전수 통을 다시 채우는 데 '+nf(Math.ceil(s.tank/extra))+'일이 걸립니다.':extra===0?'공급과 사용이 같습니다. 한 번 줄어든 비축분은 다시 차지 않습니다.':'확인한 보충량이 하루 사용량보다 '+nf(-extra,2)+'L 적습니다. 대체 급수와 이동 계획을 먼저 마련하세요.';
   const minBat=s.usable?Math.ceil(o.peak*100/s.usable):null;
   const compare='<p>처음에 가득 채웠다고 가정하고, 남을 때 채우고 모자랄 때 쓰는 계산을 반복했습니다. 발전 중지 전후의 흐린 날도 포함됩니다.</p>'+
    stats([stat('배터리 표시 용량',minBat===null?'환산 불가':nf(minBat,0)+'Wh',o.pvBalance<0?'기간 전체 발전이 부족함':'출력 기준 누적 부족 '+nf(o.peak,0)+'Wh',o.pvBalance<0),
           stat('안전수 저장량',s.supply?nf(Math.ceil(o.waterPeak),0)+'L':'수원 미확인',o.drinkBalance<0?'기간 전체 보충이 부족함':'현재 펌프 조건 유지',o.drinkBalance<0)])+
    (o.pvBalance<0||o.drinkBalance<0?'<p class="warning">전체 기간의 공급이 수요보다 적은 항목이 있습니다. 저장량만 늘리면 언젠가 다시 부족합니다. 사용을 줄이거나 공급처를 먼저 보완하세요.</p>':'')+
    '<p>숫자는 선택한 기간의 부족분을 메우기 위한 이론값입니다. 집과 배터리의 실제 구매 규격으로 쓸 수 없습니다. 충전율·저온·보호 여유와 바닥 하중을 따로 확인하세요. 전원을 바꾸면 펌프와 물도 다시 계산해야 합니다.</p>'+
    '<p>장비부터 사기 전에 아래 절약 예시와 비교하세요. 필수 의료·냉장·난방이나 연락을 줄이지 마세요.</p>';
   const lean=Model.simulate({...s,laptop:0,transit:0},w,s.year);
   const cases=[0,1,2].map(schedule=>schedule===s.schedule?o:Model.simulate({...s,schedule},w,s.year));
   const nightSummary=caseData=>caseData.shortHours?nf(caseData.shortHours)+'회 (야간 '+nf(caseData.nightHours)+'회)':'없음';
   const timing=fold('낮에 쓰면 얼마나 달라지나요?',
     '<p>장비와 하루 사용량은 같습니다. 노트북과 통신을 쓰는 시각, 이동수단 충전 시각만 바꿨습니다. 배터리가 먼저 비는 때를 비교하세요.</p>'+
     dataTable(['계산 기준','전기 부족일','부족 시간대','안전수 부족일'],cases.map((c,i)=>[['하루 합계','낮 위주','저녁 위주'][i]+(s.schedule===i?' ✓':''),nf(c.power.days),i?nightSummary(c):'시간 구분 없음',nf(c.water.days)]),'시간대에 따른 전기와 안전수 부족','num')+
     '<p>밤은 저녁 6시부터 다음 날 아침 6시 전까지입니다. 한 시간에 조금이라도 모자라면 한 번 셉니다. 전동 펌프를 쓰면 그날은 안전수 보충도 멈춘다고 봅니다.</p>'+
     '<p>필수 의료·냉장·난방과 긴급 통신은 계속 유지하세요. 시간 안에서 순간적으로 큰 힘이 필요한 기기의 작동 여부는 따로 확인합니다. <a href="#read/method/2">시간을 나눈 방법</a></p>');
   const summaryTime=s.schedule?(o.shortHours?'첫 부족은 '+o.firstHour+'대입니다. 부족한 '+nf(o.shortHours)+'개 시간대 중 야간은 '+nf(o.nightHours)+'개입니다.':'한 시간씩 계산했을 때 전기가 부족한 시간대는 없습니다.'):'하루 합계로는 밤에 먼저 방전되는 경우를 알 수 없습니다.';
   const compareTime=cases[1].power.days===cases[2].power.days?
      (cases[1].power.days?'낮과 저녁 모두 부족한 날이 '+nf(cases[1].power.days)+'일입니다.':'낮과 저녁 모두 계산상 부족한 날이 없습니다.'):
      '같은 장비로 낮에 쓰면 '+nf(cases[1].power.days)+'일, 저녁에 쓰면 '+nf(cases[2].power.days)+'일 전기가 모자랍니다.';
   const high=Math.max(1,...o.months.flatMap(k=>[k.pv/k.count,k.need/k.count]));
   const change=(s.dark||s.dry)?' · 매년 1월 15일부터 발전 '+s.dark+'일, 급수·집수 '+s.dry+'일 중지':'';
   const marks=o.months.map((k,i)=>'<div class="bar"><div><i style="height:'+100*k.pv/k.count/high+'%"></i><i style="height:'+100*k.need/k.count/high+'%"></i></div>'+(i+1)+'</div>').join('');
   const rows=o.months.map((k,i)=>[i+1+'월',nf(k.pv/k.count,0),nf(k.need/k.count,0),k.power,k.water,k.wash,nf(k.rain/(o.days/365),1)]);
   const foot=(r,u)=>r.days?nf(r.amount,1)+u+' · 최장 연속 부족은 '+r.worst+'까지 '+r.max+'일':'모의 기간의 부족 없음';
   return '<h2>'+w.name+' · '+(s.year?s.year+'년':'2021~2023년')+'</h2><p class="hint">'+timeOptions[s.schedule]+' · '+nf(o.days)+'일 중 목표량을 다 채우지 못한 날을 셉니다.'+change+'</p>'+
    status('전기 '+p.days+'일, 안전수 '+a.days+'일, 청소수 '+v.days+'일 부족')+
    stats([statFor('전기',p),statFor('안전한 물',a),statFor('청소 전용 물',v),stat('동시 부족',nf(o.simultaneous)+'일','전기와 안전수',o.simultaneous>0)])+
    '<p><b>'+compareTime+'</b> '+(s.schedule&&!o.shortHours?'':summaryTime)+'</p>'+timing+
    notice(!s.supply?'수원 확인 전 · 보충 0L':extra<=0?'안전수 부족에 대비하세요':'안전수 비축 회복',refill,!s.supply||extra<=0)+
    '<p>비축량을 원래대로 채우는 비용까지 포함해 생수로 부족분을 메우면 월평균 약 <b>'+nf(outside.monthly,0)+'원</b>입니다. 운반비는 별도입니다. <a href="#cost">3년 예산에 넣어 보기</a></p>'+
    '<h2>한 번도 보충하지 못한다면</h2>'+
    stats([stat('전기 · 가장 많이 쓰는 날',time(o.cap*s.stock/100,hi),nf(hi,0)+'Wh/일 · 처음 '+nf(o.cap*s.stock/100,0)+'Wh'),stat('마실 물과 위생',time(s.tank,s.clean),nf(s.clean)+'L/일 · 처음 '+nf(s.tank)+'L')])+
    '<p>하루 발전량이 수요보다 적은 기간은 최장 <b>'+o.cloud.max+'일</b>, 받을 빗물이 없던 기간은 최장 <b>'+o.dry.max+'일</b>입니다. 눈·결빙으로 집수를 멈춘 날도 포함합니다.</p>'+
    '<p class="hint">배터리가 비기 직전까지 버티는 계획은 위험합니다. 전기 부족일에는 전동 펌프의 급수량을 0으로 둡니다. 물이 부족해도 빗물은 마실 물에 더하지 않습니다.</p>'+
    '<h2>월별 하루 평균 전기</h2><p class="hint">1~12월 · 왼쪽은 발전, 오른쪽은 사용량입니다. 가장 긴 막대는 '+nf(high,0)+'Wh입니다.</p><div class="chart" aria-hidden="true">'+marks+'</div>'+
    fold('얼마를 저장해야 부족하지 않을까?',compare+dataTable(['전기 사용','겨울 Wh/일','부족 일수'],[['지금 조건',nf(ld.win,0),p.days],['노트북·이동 충전 제외',nf(lean.ld.win,0),lean.power.days]],'선택 기기 줄이기','num'))+
    fold('월별 수치로 보기','<p>발전·사용은 하루 평균 Wh입니다. 부족 일수는 선택한 기간의 합계, 강수량은 해당 월의 관측 합계 평균(mm)입니다.</p>'+dataTable(['월','발전','사용','전기 부족일','안전수 부족일','청소수 부족일','강수량'],rows,'월별 발전과 물 부족','num'))+
    fold('열원과 연료비','<p>온수에 하루 '+nf(h.hot,0)+'Wh, 겨울 방 난방에 하루 '+nf(s.space)+'kWh의 열을 가정했습니다. 겨울 하루 전기 합계는 '+nf(ld.win,0)+'Wh, 여름은 '+nf(ld.sum,0)+'Wh입니다.</p><p>비전기식으로 남은 연료 에너지는 연 '+nf(h.stored,0)+'kWh로, 입력한 단가에서 연 '+nf(h.price,0)+'원입니다. 미산정 항목과 배달비·취사·배관 손실은 별도입니다. 공간 난방 0은 난방 대책이 있다는 뜻이 아닙니다.</p>')+
    fold('얼마나 모자라고 넘쳤나요?','<p>전기 부족량 '+foot(p,'Wh')+'</p><p>안전수 부족량 '+foot(a,'L')+'</p><p>청소수 부족량 '+foot(v,'L')+'</p><p>남아서 못 쓴 발전량 '+nf(o.loss/1000)+'kWh, 넘친 청소수 '+nf(o.over,0)+'L입니다. 저장고가 가득 차 받지 않은 안전수는 '+nf(o.waterWaste,0)+'L입니다.</p>'+
     '<p><b>안전수 부족분을 모두 산다면</b> 부족량에 마지막 날 통을 다시 채울 '+nf(outside.restore,1)+'L까지 합쳐 '+nf(outside.litres,1)+'L입니다. <a href="https://emart.ssg.com/item/itemView.ssg?itemId=1000043234963&amp;salestrNo=2034&amp;siteNo=6001">생수 12L에 1,980원</a> 예시로 '+nf(outside.packs)+'묶음, 합계 '+nf(outside.total)+'원입니다. 첫 비축분·청소수와 운반비는 별도입니다. 가격과 배달 가능 여부를 확인하세요.</p>')+
    '<div class="toolbar">'+act('dailyCSV','일별 기록 CSV','FileDown')+(s.schedule?act('hourCSV','시간별 전기 CSV','FileDown'):'')+act('print','인쇄','Printer')+'</div><p class="hint">날짜는 한국 시간입니다. 시간 안의 구름·기동 전력, 실제 수질·장비 고장은 재현하지 않습니다. 새로고침하면 입력이 지워집니다. <a href="#read/method">자료와 계산식</a></p>'+paperJournal();
 }
 function initSim(){
   const box=$('#inputSim'),out=$('#outcome');
   let chosen=1;
   function set(s){for(const [k,v] of Object.entries(s)){
     const el=$('#'+k,box);if(!el||!el.name)continue;
     if(el.type==='checkbox')el.checked=!!v;else el.value=v;
   }}
   function paint(){
    if(!validate(box,out))return;
    const s=readForm(box),w=WEATHER[s.area];
    if(s.hot>s.clean){out.innerHTML=notice('온수 사용량 확인','하루 안전수에 온수도 포함하세요. 온수량이 더 많으면 계산할 수 없습니다.',true);return}
    const keep=$$('details',out).map(d=>d.open);
    const o=Model.simulate(s,w,s.year);
    simDraft={chosen,s,outside:Model.backupWater(s,o)};
    out.innerHTML=simOutput(s,w,o);
    $$('details',out).forEach((d,i)=>d.open=!!keep[i]);
    if(s.schedule)$('#hourCSV').onclick=()=>csv(w.name+'-'+(s.schedule===1?'낮':'저녁')+'-시간별전기',[
     ['날짜_KST','시작시각_시','발전_Wh','사용목표_Wh','종료잔량_Wh','부족_Wh','버린전기_Wh'],
     ...Model.simulate(s,w,s.year,'hours').hours]);
    watchTables();
    $('#dailyCSV').onclick=()=>csv(w.name+'-전기와물',[
     ['날짜_KST','발전_Wh','사용목표_Wh','종료잔량_Wh','전기부족_Wh','버린전기_Wh','가용급수_L','안전수잔량_L','안전수부족_L','관측강수_mm','집수_L','청소수잔량_L','넘친물_L','청소수부족_L'],
     ...Model.simulate(s,w,s.year,true).rows]);
   }
   shortcuts(box,out);
   box.oninput=paint;
   segment('mode',i=>{chosen=i;set(Model.presets[i]);paint()});
   if(simDraft){chosen=simDraft.chosen;set(simDraft.s);$$('#mode button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===chosen)))}
   $('#verified').onclick=()=>{$('#supply').value=$('#clean').value;paint()};
   $('#tryWeek').onclick=()=>{set({dark:7,dry:14});$('#dark').closest('details').open=true;paint();jump()};
   $('#undo').onclick=()=>{set({...base(1),area:0,year:0});$$('#mode button')[1].click();$$('details',box).forEach(d=>d.open=false);paint()};
   $('#runSim').onclick=()=>{paint();jump()};
   paint();
 }
 const houses=[
  ['빈집 임차',500,0,0,150,10,30,0,500,0],
  ['헌집 매입·개조',0,0,3500,1200,170,0,0,0,3000],
  ['임차지 신축',200,0,5800,1500,180,10,650,200,0],
  ['매입지 신축',0,1000,5800,1500,240,0,0,0,3500],
  ['보유지 신축',0,0,5800,1500,180,0,0,0,2700]
 ];
 const homeFields=[['deposit','보증금'],['land','토지 구입'],['house','집 구입·신축'],['works','개조·토목·설비 공사'],['tax','세금·거래·허가 등'],['rent','월세·토지 월 임차료'],['end','종료 때 철거·이사'],['refund','돌려받을 보증금'],['resale','집·토지 순회수 예상']];
 const mobility=[
  ['전기자전거',92,3.5,20,0,12,0],
  ['전기스쿠터',504,7.5,170,0,45,0],
  ['보유 승용차',0,13,350,600,0,12],
  ['중고 경차',550,10,300,0,0,15],
  ['버스·택시',0,8,0,0,0,0]
 ];
 const gear=[[84,8,1,1.5],[300,8,1.5,3.5],[980,12,3,7]];
 const groupFields=[['gear','추가 장비'],['fuel','월 연료비'],['consumables','월 소모품'],['saved','월 정비·교체 적립']];
 const movFields=[['vehicle','처음 구입비'],['fixed','월 고정비·정비·대체교통'],['sellCar','3년 뒤 순매각'],['already','보유차 현재 가치'],['whkm','충전량 (Wh/km)',500],['kmL','연비 (km/L, 없으면 0)',100]];
 const assign=(fields,values)=>Object.fromEntries(fields.map(([name],i)=>[name,values[i]]));
 const homeDefaults=i=>assign(homeFields,houses[i].slice(1));
 const gearDefaults=i=>assign(groupFields,gear[i]);
 const carDefaults=i=>assign(movFields,mobility[i].slice(1));
 const chooseDefaults=()=>Object.fromEntries([...houses.map((h,i)=>['allowHome'+i,Number(i!==4)]),...mobility.map((m,j)=>['allowMove'+j,Number(j!==2)])]);
 const sharedDefaults=()=>({move:60,living:35,waterFee:0,km:5,trips:20,gas:1840,charging:0,cashCap:0,monthCap:0,...chooseDefaults(),...gearDefaults(1),...carDefaults(0)});
 function quote(x){
   const distance=x.km*x.trips*2,energy=distance*x.whkm,travel=x.fixed+(x.kmL?distance*x.gas/x.kmL/10000:0)+energy/1000*x.charging/10000;
   const sum=Model.budget({...x,travel,resale:x.resale+x.sellCar});
   return {...sum,travel,distance,energy};
 }
 const won=x=>nf(x,2)+'만 원';
 function cost(){
   const s=sharedDefaults();
   const list=(label,arr,k,i)=>select(k,label,arr.map((r,j)=>[j,r[0]]),i);
   const picks=(title,prefix,arr)=>'<fieldset><legend>'+title+'</legend>'+arr.map(([name],i)=>opt(prefix+i,name,!!s[prefix+i])).join('')+'</fieldset>';
   const water=simDraft?'<p class="hint noprint">마지막 시험은 '+WEATHER[simDraft.s.area].name+' · '+(simDraft.s.year?simDraft.s.year+'년':'3년')+' · 안전수 '+nf(simDraft.s.clean)+'L/일입니다. 부족분을 생수로 살 경우 월평균 '+nf(simDraft.outside.monthly,0)+'원입니다. 아래를 누르면 입력한 물 비용이 이 금액으로 바뀝니다. 운반비는 따로 더하세요.</p><div class="toolbar">'+act('takeWater','시험의 물 구입비 넣기','Droplets')+'</div>':'<p class="hint noprint"><a href="#sim">전기와 물 시험</a>을 하면 생수로 부족분을 채우는 비용을 여기로 가져올 수 있습니다.</p>';
   return intro('산촌 생활 3년 예산','금액은 만 원입니다. 가상 견적을 고쳐서 집과 땅, 이동수단을 함께 비교하세요. 보증금은 처음 필요하고 나중에 돌려받는 돈으로 나눕니다.')+
   notice('전기·수도가 없는 집에 대한 연습용 숫자입니다.','임차 보증금·월세는 괴산의 마감된 공고에서 따왔습니다. 36개월 거주, 집의 공사비와 매각액 등 나머지는 비교 가정입니다. 관정·오수·난방이 없으면 견적을 더하세요.')+
   '<div class="calc-grid"><div class="fields" id="costForm"><h2>1. 집마다 다른 금액</h2>'+
   list('수정할 집 선택',houses,'homeOption',0)+'<p class="hint">계산한 값은 이 탭에서 다른 글을 봐도 유지되고 새로고침하면 사라집니다. 보유지는 땅을 계속 보유하고 건물 가치만 회수하는 예입니다.</p>'+
   '<div id="specific">'+fields(homeDefaults(0),homeFields)+'</div>'+
   '<h2>2. 공통으로 넣을 금액</h2>'+fields(s,[['move','처음 이사·운반비'],['living','월 식비·통신·기타'],['waterFee','월 물 구입·운반비']])+water+
   list('추가 설비와 유지비',Model.presets.map(p=>[p.name]),'gearOption',1)+fields(s,groupFields)+
   '<p class="hint">기본 비상은 장기 거주 조건이 갖춰진 집에서만 비교하세요. 월 식비 30, 통신·기타 5부터 시작합니다. <a href="#read/start">단계별 내역</a></p>'+
   '<h2>3. 주로 쓸 이동수단</h2>'+list('수정할 이동수단',mobility,'carOption',0)+fields(s,[['km','편도 거리 (km)',1000],['trips','월 왕복 횟수',1000,0,1]])+
   fold('이동 비용과 충전 단가',fields(s,movFields)+fields(s,[['gas','휘발유 (원/L)'],['charging','외부 충전 (원/kWh)']])+'<p class="hint">자가발전은 별도 요금을 0원으로 둡니다. 전원 용량은 꼭 늘려 계산하세요. 버스·택시는 거리와 무관하게 월 교통비를 직접 입력합니다.</p>')+
   fold('가능한 조합과 예산 상한',fields(s,[['cashCap','입주비와 첫 달 상한'],['monthCap','월평균 상한']])+
      '<p class="hint">상한 0은 제한이 없습니다. 토지와 차가 없는 조건으로 시작합니다. 직접 갈 수 있는 길과 제설, 임차·공사 동의를 확인한 뒤 불가능한 선택지를 빼세요.</p>'+
      '<div class="cost-picks">'+picks('비교할 집','allowHome',houses)+picks('비교할 이동수단','allowMove',mobility)+'</div>')+
   '<div class="toolbar">'+act('seeCost','비교표 보기','Calculator','green')+act('resetCost','전체 초기화','RotateCcw')+'</div></div>'+
   '<div class="results" tabindex="-1" id="outcome"></div></div>'+
   section('현장 확인과 이전 조사',cards([['#read/land','House','임차와 신축 확인 사항','실제 지역 공고와 주의점'],['#read/transportation','Bike','전기자전거와 스쿠터','보험·등록·거리별 조건'],toolList[0],toolList[5]],'pairs'));
 }
 function initCost(){
  const el=$('#costForm'),dest=$('#outcome');
  let hs=houses.map((_,i)=>homeDefaults(i)),ms=mobility.map((_,i)=>carDefaults(i)),gi=1,ci=0,hi=0;
  const apply=s=>Object.entries(s).forEach(([k,v])=>{const f=$('#'+k,el);if(f.type==='checkbox')f.checked=!!v;else f.value=v});
  function paint(e){
   if(e?.target.id==='homeOption'){
    hi=+e.target.value;apply(hs[hi]);
   }
   if(e?.target.id==='carOption'){
    ci=+e.target.value;apply(ms[ci]);
   }
   if(e?.target.id==='gearOption'){
    gi=+e.target.value;apply(gearDefaults(gi));
   }
   if(!validate(el,dest))return;
   const s=readForm(el);
   if(s.refund>s.deposit){dest.innerHTML=notice('반환액을 확인하세요.','돌려받을 보증금은 처음 낸 보증금보다 클 수 없습니다.',true);return}
   for(let [k] of homeFields)hs[hi][k]=s[k];
   for(let [k] of movFields)ms[ci][k]=s[k];
   costDraft={s,hs:hs.map(h=>({...h})),ms:ms.map(m=>({...m})),gi,ci,hi};
   let sum=quote(s);
   let all=hs.map(h=>quote({...s,...h})),byMode=ms.map(m=>quote({...s,...m}));
   const options=hs.flatMap((h,i)=>ms.map((m,j)=>({i,j,...quote({...s,...h,...m})})));
   const fit=Model.candidates(options,s),pick=fit[0],leastRisk=[...fit].sort((a,b)=>a.noSale-b.noSale||a.initial-b.initial)[0];
   const describe=q=>houses[q.i][0]+' · '+mobility[q.j][0];
   const best=pick?notice('선택한 조건에서 3년 순비용이 가장 낮은 조합',describe(pick)+' · '+won(pick.net)+'입니다. 입주비와 첫 달 '+won(pick.initial)+', 월평균 '+won(pick.month)+'입니다. 조건에 맞는 '+fit.length+'개 중 보증금만 돌려받을 때 가장 저렴한 조합은 '+describe(leastRisk)+' · '+won(leastRisk.noSale)+'입니다.')+
    (hi===pick.i&&ci===pick.j?'':'<div class="toolbar">'+act('applyBest','이 조합을 예산표에 적용','ArrowRight')+'</div>'):
    notice('조건에 맞는 조합이 없습니다.','비교할 집과 이동수단을 하나 이상 표시하고 입주비와 월평균 상한을 확인하세요. 아래 금액은 선택한 예시입니다.',true);
   const delta=all[3].net-all[4].net;
   const name=(i,k,a)=>a[i][0]+(i===k?' ✓':'');
   dest.innerHTML=best+'<h2>'+houses[hi][0]+' · '+mobility[ci][0]+'</h2>'+status('3년 순비용 '+won(sum.net))+
    stats([stat('3년 순비용',won(sum.net),'보증금·회수액과 보유차 가치 반영'),stat('처음 필요한 돈',won(sum.first),'첫 달 생활비 제외'),stat('한 달 평균',won(sum.month),'적립액 전부 사용 가정')],true)+
    [['입주비와 첫 달',sum.initial],['36개월 총지출',sum.gross],['보증금만 돌려받는 경우',sum.noSale],['보증금 외 지출 20% 상승',sum.stress]].map(([t,v])=>'<div class="cost-row"><span>'+t+'</span><b>'+won(v)+'</b></div>').join('')+
    '<p class="hint">두 표는 제외한 경우도 함께 보여 줍니다. 차를 계속 보유한다면 보유차 현재 가치에서 3년 뒤 가치를 뺀 감가를 반영합니다. 매각이 어려우면 회수액을 0으로도 시험하세요.</p>'+
    '<h2>같은 이동수단으로 집 비교</h2>'+dataTable(['집 · 만 원','처음','월','3년 순비용'],all.map((o,i)=>[name(i,hi,houses),nf(o.first),nf(o.month,2),nf(o.net,1)]),'집 다섯 가지','num')+
    '<p>토지 매입과 비교하면 보유지의 초기 자금은 '+won(Math.abs(all[3].first-all[4].first))+' '+(all[3].first>=all[4].first?'적고':'많고')+', 순비용은 '+won(Math.abs(delta))+' '+(delta>=0?'적습니다.':'많습니다.')+'</p>'+
    '<h2>같은 집에서 이동수단 비교</h2>'+dataTable(['교통 · 만 원','처음','월','3년 순비용'],byMode.map((o,i)=>[name(i,ci,mobility),nf(o.first),nf(o.month,2),nf(o.net,1)]),'교통별 생활비 합계','num')+
    '<p class="hint">표의 금액은 집과 생활비까지 합한 값입니다. 현재 월 '+nf(sum.distance)+'km, 이동비만 월 '+won(sum.travel)+'입니다. 차를 남겨 두고 자전거를 사면 자동차 유지비도 더하세요.</p>'+
    (sum.energy?notice('전기 이동수단 충전량','한 달 '+nf(sum.energy/1000,2)+'kWh입니다. 하루 평균 '+nf(sum.energy/30,0)+'Wh, 한 번 왕복에 '+nf(s.km*2*s.whkm)+'Wh를 전기 계산의 기타 항목에 반영하세요.'):'')+
    fold('계산 방식과 빠진 비용','<p>처음 = 보증금 + 토지 + 주택 + 공사 + 세금 등 + 추가 장비 + 운반 + 차량 구입. 총지출 = 처음 + 월 지출 × 36 + 종료비. 순비용 = 총지출 − 반환 보증금 − 집·토지·교통 회수 + 보유차 시작 가치.</p><p>금융비·보유 토지의 기회비용·의료비·보험·대피비 등은 빠질 수 있습니다. 수리비, 난방비, 운반비가 집마다 다르면 조건별로 CSV를 받으세요. 3년보다 짧은 계약은 이사·다음 임차료도 직접 더하세요. <a href="#read/budget">기존 조사와 교통 근거</a></p>')+
    '<div class="toolbar">'+act('saveCost','25가지 조합 CSV','FileDown','green')+act('print','인쇄','Printer')+'</div>';
   watchTables();
   if($('#applyBest'))$('#applyBest').onclick=()=>{
    hi=pick.i;ci=pick.j;apply({...hs[hi],...ms[ci],homeOption:hi,carOption:ci});paint();jump();
   };
   $('#saveCost').onclick=()=>csv('산촌집-36개월',[['집','교통','처음_만원','월_만원','총지출_만원','순비용_만원','보증금만회수_만원','20퍼센트상승_만원','월충전_Wh',...homeFields.map(x=>x[1]),...groupFields.map(x=>x[1]),...movFields.map(x=>x[1]),'이사비','기본생활비','편도km','월왕복','휘발유_원','충전_원','월물구입운반_만원','입주와첫달_만원','조건통과','입주상한_만원','월상한_만원','집포함','교통포함'],
    ...hs.flatMap((h,i)=>ms.map((m,j)=>{let v={...s,...h,...m},q=quote(v);return [houses[i][0],mobility[j][0],q.first,q.month,q.gross,q.net,q.noSale,q.stress,q.energy,...[...homeFields,...groupFields,...movFields].map(([key])=>v[key]),s.move,s.living,s.km,s.trips,s.gas,s.charging,s.waterFee,q.initial,fit.some(x=>x.i===i&&x.j===j)?'예':'아니요',s.cashCap,s.monthCap,s['allowHome'+i],s['allowMove'+j]]}))]);
  }
  shortcuts(el,dest);
  if($('#takeWater'))$('#takeWater').onclick=()=>{
    $('#waterFee').value=simDraft.outside.monthly/10000;paint();$('#waterFee').focus();
  };
  $('#seeCost').onclick=()=>{paint();jump()};
  $('#resetCost').onclick=()=>{hs=houses.map((_,i)=>homeDefaults(i));ms=mobility.map((_,i)=>carDefaults(i));hi=ci=0;gi=1;apply({...sharedDefaults(),...hs[0],homeOption:0,gearOption:1,carOption:0});paint()};
  if(costDraft){({hs,ms,gi,ci,hi}=costDraft);apply(costDraft.s)}
  el.oninput=paint;paint();
 }
 return {trial,sim,sites,pack,cost,init:{trial:initTrial,sim:initSim,sites:initSites,pack:initPack,cost:initCost}};
})();
