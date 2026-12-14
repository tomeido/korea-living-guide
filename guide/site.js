'use strict';
const app=$('#app');
const edition=document.documentElement.dataset.edition||'web';
if(edition==='web'&&location.protocol!=='file:'){
 const link=document.createElement('link');link.rel='manifest';link.href='guide/manifest.webmanifest';document.head.append(link);
}
const topics=[
 ['start','NotebookPen','얼마나 갖출까','세 단계 예산 · 직접 할 일과 교체비','기본 비상 장기 절약 편안한 생활 예산 자립 장비 자급 자족 비용'],
 ['land','MapPinned','집과 땅 고르기','임차·매입·신축 · 재해와 진입로','산골 은둔 빈집 산지 재난 위험 주택 후보지 지역'],
 ['energy','Sun','전기 만들기','태양광 · 배터리 · 전력 장부','발전 정전 솔라 패널 충전 전기자전거 배터리'],
 ['safe-water','Droplets','마실 물과 빗물','수질검사 · 중력 여과 · 보관','정수 생수 우물 계곡 샘물 지하수 단수 식수 빗물'],
 ['winter','ThermometerSun','난방과 온수','열원 · 동파 · 겨울 대피','보일러 난로 추위 동파 온수 샤워 겨울'],
 ['food','Sprout','식량과 위생','냉장고 · 화장실 · 텃밭','밥 먹을 것 식사 비상식품 텃밭 식량 배변'],
 ['inside','House','작고 편안한 집','6·10·15평 배치 · 빛과 소리','산촌집 산골 은둔 결로 소음 혼자 도면 평면도 편안한 주거'],
 ['signal','Wifi','인터넷과 여가','일 · 독서 · 영화 · 안부 약속','통신 휴대폰 연락 전화 유튜브 게임 인터넷 영상']
];
const toolList=[
 ['#sim','CloudSun','전기와 물은 며칠 버틸까','여섯 지역의 낮과 밤 · 발전·강수 3년 시험'],
 ['#sites','MapPinned','두 집 중 어디가 나을까','출입·수원·겨울·소음·생활 여건 점검'],
 ['#cost','Wallet','3년 동안 얼마가 들까','산촌집 다섯 가지와 이동수단 비교'],
 ['#pack','Backpack','며칠치를 준비할까','24시간부터 30일까지 물·식량·위생'],
 ['offgrid/index.html','BatteryCharging','30W급 소형 충전대','기존 USB 전원과 장보기 계산기'],
 ['calculator/index.html','Calculator','일반 주거 36개월','기존 원룸·빈집·신축과 교통비 계산기'],
 ['#trial','NotebookPen','사흘 사용 기록','실제로 쓴 전기와 물 · 보급 전 여유']
];
const printList=[
 ['guide/print/first.pdf','Printer','냉장고에 붙이는 비상 행동표','A4 한 장 · 내 주소와 연락처 칸'],
 ['guide/print/systems.pdf','Sun','전기와 물 자립 수첩','전력 장부 · 정수 · 열과 식량 · 시험표'],
 ['guide/print/home.pdf','House','조용한 산촌집 설계 수첩','후보지 점검 · 비용 · 세 가지 평면'],
 ['offgrid/field-guide.pdf','BookOpen','작은 설비 만들기','기존 26쪽 · 그림과 실습'],
 ['output/pdf/korea-living-guide.pdf','BookOpen','한 사람의 집','기존 50쪽 · 주거와 이동비 조사']
];
const zones=['#now','#life','#tools','#library'];
const route=(path)=>{try{return decodeURIComponent(path.replace(/^#/,''))||'home'}catch{return 'home'}};
const album=ids=>cards(topics.filter(t=>!ids||ids.includes(t[0])).map(([id,i,t,q])=>['#read/'+id,i,t,q]),'pairs');
const rescue=()=>'<a class="rescue" href="tel:119" aria-label="119 긴급 구조 전화하기">'+icon('Phone',18)+'<b>119</b> 긴급 구조</a>';
const textsafe='<p class="hint">위급하면 안전한 곳에서 119에 연락하세요. 재난문자와 현장 지시를 먼저 따르세요.</p>';
const call=()=>'<div class="call">'+btn('tel:119','119 구조·구급','Phone','red')+btn('tel:112','112 경찰','Phone')+'</div>';
function quick(){
 return '<div class="quick">'+ACTIONS.map(([id,i,,t])=>'<a href="#act/'+id+'" class="q-'+id+'">'+icon(i,28)+'<span>'+t+'</span></a>').join('')+'<a class="pack" href="#pack">'+icon('Backpack',27)+'<span>비상 준비</span></a></div>';
}
function home(){
 return '<div class="hero"><div class="hero-copy"><div class="eyebrow">'+icon('Sprout',19)+' 1인 가구를 위한 자립 안내서</div><h1>산촌에서 혼자,<br>안전하게 사는 법</h1><p>집을 고르는 일부터 전기와 물이 끊긴 날까지</p><div class="hero-actions">'+btn('#now','지금 재난 상황입니다','TriangleAlert','red')+btn('#life','혼자 조용히 살고 싶어요','House','green')+'</div></div></div>'+
 section('지금 어떤 상황인가요?',quick(),rescue())+
 '<aside class="strip">'+icon('FileDown',27)+'<div><b>연결이 끊겨도 볼 수 있게</b><span>평소에 저장하고, 한 장은 인쇄해 두세요.</span></div>'+btn('#save','오프라인 저장','Download')+'</aside>'+
 section('산촌 생활 시작하기',album(['start','land','energy','safe-water']),'<a class="more" href="#life">전체 보기 '+arrow()+'</a>')+
 section('내 상황으로 계산하기',cards(toolList.slice(0,3),'thirds'))+
 section('짧은 영상으로 배우기',filmGrid(3),'<a class="more" href="#films">영상 6편 '+arrow()+'</a>');
}
function now(){
 return heading('지금 어떤 상황인가요?','가장 급한 위험을 누르세요. 재난문자와 현장 지시가 우선입니다.',[],rescue())+quick()+
 section('도움을 청할 때','<div class="say">“여기는 <b>주소나 가까운 표지</b>입니다. <b>무슨 일</b>이 났고, <b>몇 명</b>이 다치거나 갇혔습니다.”</div>'+call()+'<p>주소를 모르면 도로명 표지, 건물 이름, 국가지점번호를 읽어 주세요. 통화를 유지하며 안내를 따르세요.</p>')+
 section('안전할 때 준비하기',cards([toolList[3],printList[0],['#clip/help','CirclePlay','처음 보는 재난 대처 영상','한국어 해설과 자막'],['#save','Download','오프라인 저장','다음 정전에 대비하기']],'pairs'));
}
function emergency(a){
 const [id,i,t,name,headline,steps,no,when,after,source]=a;
 const related={blackout:'energy','no-water':'safe-water',heat:'inside',cold:'winter',signal:'signal',co:'winter',slide:'land',flood:'land',quake:'inside',fire:'inside',wildfire:'land'}[id];
 const extra=id==='heat'?'<a href="https://www.kdca.go.kr/bbs/kdca/263/305240/download.do#page=34">질병관리청 온열질환 안내</a>':id==='cold'?'<a href="https://www.kdca.go.kr/bbs/kdca/46/311113/download.do">질병관리청 한랭질환 안내</a>':id==='no-water'?'<a href="https://www.cdc.gov/water-emergency/about/index.html">CDC 비상 식수</a>':id==='fire'?'<a href="https://www.safetv.go.kr/base/video/view?idx=2951&menuLevel=1&menuNo=&playlistManagementIdx=8">안전한TV 대피 안내</a>':'';
 return '<article class="emergency"><div class="em-line"><a href="#now">'+icon('ArrowLeft',20)+' 다른 재난</a>'+rescue()+'</div><div class="alert-heading"><div><strong>'+icon(i,24)+name+'</strong><h1>'+headline+'</h1></div><audio preload="none" src="guide/audio/'+id+'.mp3"></audio>'+act('listen','듣기','Volume2')+'</div><ol class="steps">'+steps.map(x=>'<li>'+x+'</li>').join('')+'</ol>'+notice('하지 마세요',no,true)+notice('대피와 구조',when)+textsafe+call()+
 '<div class="further">'+fold('안전해진 뒤 확인할 일','<p>'+after+'</p>'+btn('#read/'+related,BOOKS[related].title,'BookOpen'))+fold('출처와 인쇄','<p>2026년 12월 15일 확인 · 핵심 행동을 짧게 정리했습니다.</p><div class="links"><a href="'+esc(sourceOf(source))+'">'+(id==='co'?'미국 CDC':id==='no-water'?'도봉구 식용수 안내':'국민안전24')+' 원문</a>'+extra+'</div><div class="toolbar">'+btn('guide/print/first.pdf','한 장 행동표','FileDown')+act('print','이 상황 인쇄','Printer')+'</div>')+'</div></article>';
}
function life(){
 return heading('혼자 조용히 살기','전기와 수도가 없는 산촌집을 기준으로, 한 가지씩 직접 확인해 보세요.')+'<div class="feature"><div><span class="eyebrow">처음이라면</span><h2>물과 겨울부터 확인하세요</h2><p>적법한 기존 집을 잠시 빌려 물을 재고 난방을 시험합니다. 전기와 가전은 그 뒤에 늘려도 됩니다.</p>'+btn('#read/start','세 단계 예산 보기','ArrowRight','green')+'</div><img src="guide/art/cabin.webp" alt="마당에 물통이 있고 지붕에 태양광 패널이 놓인 산촌집"></div>'+
 section('내게 필요한 주제',album())+
 section('집 크기와 배치 비교','<div class="plans">'+[6,10,15].map((n,k)=>'<a href="#read/inside/'+k+'"><img loading="lazy" src="guide/art/plan-'+n+'.svg" alt="'+n+'평 공간 배치"><b>'+n+'평 · '+['한 방에 담기','침실 분리','취미 공간'][k]+arrow()+'</b></a>').join('')+'</div>')+
 section('현장에 가기 전에',cards([toolList[1],toolList[0],toolList[2],toolList[6],['#read/field-trial','ListChecks','집에서 하는 사흘 시험','준비 순서와 중단 조건'],['#read/field-build','HardHat','작은 전원과 급수대 조립','준비물과 시험 방법']],'pairs'));
}
function toolIndex(){return heading('내 상황으로 계산하기','개인 정보 없이 쓸 수 있습니다. 결과는 장비 구매 전 비교용입니다.')+cards(toolList,'pairs')+section('어떤 계산부터 할까요?',notice('정착지를 고르는 중이라면','두 집의 필수 조건을 먼저 확인하세요. 전기와 물을 시험하고 3년 예산에 실제 견적을 넣습니다.')+album(['start','energy']))}
function filmGrid(n=6,level='h3'){
 return '<div class="film-grid">'+FILMS.slice(0,n).map(({id,title,seconds,summary})=>'<a href="#clip/'+id+'"><div class="thumb"><img src="guide/films/'+id+'.webp" alt="" loading="lazy"><span>'+icon('Play',19)+'</span><small>'+Math.floor(seconds/60)+':'+String(Math.floor(seconds%60)).padStart(2,'0')+'</small></div><'+level+'>'+title+'</'+level+'><p>'+summary+'</p></a>').join('')+'</div>';
}
function clip(f){
 const {id,title,summary,lines,related}=f;
 const base='guide/films/'+id;
 if(edition==='reading'){
   return '<article class="narrow">'+heading(title,summary,['films','영상 대본'])+notice('이 파일은 읽기판입니다.','여기서는 전체 대본을 볼 수 있습니다. 영상은 인터넷을 연결한 뒤 웹에서 재생하거나 영상 포함판을 받으세요.')+'<div class="toolbar">'+btn('https://tomeido.github.io/korea-living-guide/#clip/'+id,'웹에서 보기','ExternalLink')+btn('#'+related,'이어 읽기','BookOpen','green')+'</div>'+fold('전체 대본',lines.map(x=>'<p>'+esc(x)+'</p>').join(''),true)+'</article>'+section('다른 대본',filmGrid());
 }
 return '<article class="narrow">'+heading(title,summary,['films','영상 6편'])+
 '<video class="film" controls playsinline preload="metadata" poster="'+base+'.webp" aria-label="'+title+'"><source src="'+base+'.mp4" type="video/mp4">'+(location.protocol==='file:'?'':'<track src="'+base+'.vtt" kind="captions" srclang="ko" label="한국어">')+'아래 영상 파일을 내려받아 주세요.</video><p class="hint" id="video-hint">한국어 합성 음성 · 영상에 전체 자막이 들어 있습니다. 자막이 두 줄로 겹치면 플레이어의 자막을 꺼 주세요.</p>'+
 '<div class="toolbar"><a class="btn plain" download href="'+base+'.mp4">'+icon('Download')+' 영상 저장</a><a class="btn plain" download href="'+base+'.vtt">'+icon('FileText')+' 자막 저장</a>'+btn('#'+related,'이어 읽기','BookOpen','green')+'</div>'+fold('영상 내용을 글로 읽기',lines.map(x=>'<p>'+esc(x)+'</p>').join(''))+'</article>'+section('다른 영상',filmGrid());
}
const categories=[
 ['산촌집과 자립생활',topics.map(t=>t[0]).concat(['method'])],
 ['직접 조립하고 시험하기',['field-readme','field-build','field-power','field-water','field-camp','field-trial']],
 ['집과 이동수단 조사',['original','lean','regions','market','routes','housing','transportation','visit','budget']],
 ['전기·수도와 안전',['electricity','water','heating','internet','safety','sources']]
];
function library(){
 return heading('자료실','인쇄물과 영상, 자세한 설명을 모았습니다.')+'<div class="toolbar">'+btn('#save','오프라인 저장','Download','green')+btn('#find','자료 검색','Search')+btn('#about','출처와 변경 기록','ScrollText')+'</div>'+
 section('인쇄용 PDF',cards(printList,'pairs'))+
 section('한국어 영상',filmGrid(),'<a class="more" href="#films">6편 모두 보기 '+arrow()+'</a>')+
 section('자세히 읽기',categories.map(([name,ids],k)=>fold(name+' · '+ids.length+'편',cards(ids.map(id=>['#read/'+id,'BookOpen',BOOKS[id].title,'']),'pairs'),k===0)).join(''))+
 section('표와 원자료',cards([['offgrid/parts.csv','FileSpreadsheet','소형 장비의 수량과 구매처','CSV · 품목별 가격 예시'],['data/market2.csv','FileSpreadsheet','전국 69개 시군 소형 월세','CSV · 과거 계약 통계'],['data/costs.csv','FileSpreadsheet','주거와 교통 30개 조합','CSV · 기존 3년 계산'],['#read/method','Database','모의시험의 자료와 식','기상 자료 · 한계 · 출처']],'pairs'));
}
let downloading=false,packState=null;
async function cacheMedia(cmd='check'){
 if(downloading||!('serviceWorker' in navigator)||!navigator.serviceWorker.controller)return;
 const pin=$('#pin'),message=$('#download-status');
 if(!pin)return;
 downloading=cmd!=='check';
 if(downloading){pin.disabled=true;message.textContent='이 창에서 완료를 기다려 주세요.'}
 const channel=new MessageChannel();
 channel.port1.onmessage=evt=>{
  const {ready,total,error,done}=evt.data;
  if(done){
   downloading=false;packState=ready;
   channel.port1.close();
   const note=$('#download-status');
   if(!note)return;
   note.textContent=error?'저장하지 못한 항목이 있습니다. 연결과 저장 공간을 확인하고 다시 누르세요.':ready===total?'PDF 5개와 영상 6편을 이 브라우저에 저장했습니다. 비행기 모드에서 열어 보세요.':ready?ready+'개가 저장되어 있습니다. 나머지도 받아 두세요.':'이 브라우저에 따로 저장된 영상과 PDF가 없습니다.';
   $('#pin').disabled=false;
   $('#pin').hidden=ready===total;
   $('#unpin').hidden=!ready;
   if($('#offline-note')&&ready===total)netmsg('본문과 음성, PDF 5개와 영상 6편을 이 기기에 임시 저장했습니다.');
   else if($('#offline-note'))netmsg('기본 본문과 비상 음성을 이 기기에 임시 저장했습니다. 영상과 PDF는 별도로 저장할 수 있습니다.');
  }else if($('#download-status'))$('#download-status').textContent=total+'개 중 '+ready+'개를 받았습니다.';
 };
 navigator.serviceWorker.controller.postMessage({cmd},[channel.port2]);
}
function setupPin(){
 if(edition!=='web'||!$('#pin')||!('serviceWorker' in navigator))return;
 const start=()=>{
   if(!$('#pin')||!navigator.serviceWorker.controller)return;
   $('#store-media').hidden=false;
   $('#pin').disabled=downloading;
   $('#pin').onclick=()=>cacheMedia('pin');
   $('#unpin').onclick=()=>cacheMedia('unpin');
   if(!downloading)cacheMedia('check');
 };
 if(navigator.serviceWorker.controller)start();
 else navigator.serviceWorker.addEventListener('controllerchange',start,{once:true});
}
function savePage(){
 if(edition!=='web')return heading('저장한 안내서','이 파일은 '+(edition==='reading'?'읽기판':'영상 포함판')+'입니다. 아래 PDF는 인터넷 없이 열 수 있습니다.')+cards(printList,'pairs')+section('새 판 확인',btn('https://tomeido.github.io/korea-living-guide/#save','인터넷에서 새 판 받기','ExternalLink','green'));
 return heading('인터넷 없이 읽기','통신이 잘될 때 한 번 저장하고, 비행기 모드에서 확인해 두세요.',['library','자료실'])+
 '<section class="panel" id="store-media" hidden><h2>휴대전화에서 압축을 풀기 어렵다면</h2><p>영상 6편과 PDF 5개를 지금 쓰는 브라우저에 추가로 저장하세요. 약 15MB를 받습니다. 앱 데이터 삭제나 웹 안내서 업데이트 후에는 다시 확인하세요.</p><div class="toolbar">'+act('pin','영상과 PDF 저장','Download','green')+'<button class="btn plain" id="unpin" type="button" hidden>추가 저장 해제</button></div><p class="hint" id="download-status" role="status">저장 상태 확인 중</p></section>'+
 '<div class="downloads"><div><span class="tile">'+icon('BookOpen',27)+'</span><h2>읽기판</h2><p>안내서와 계산기, 그림, PDF, 비상 음성, 영상 대본이 있습니다. 영상 파일은 빠집니다.</p>'+btn('guide/reading.zip','읽기판 ZIP · 약 7MB','Download','green')+'</div><div><span class="tile">'+icon('CirclePlay',27)+'</span><h2>영상 포함판</h2><p>읽기판에 새로 만든 한국어 영상 6편과 자막을 더했습니다. 내려받을 공간을 먼저 확인하세요.</p>'+btn('guide/complete.zip','영상 포함 ZIP · 약 17MB','Download','green')+'</div></div>'+
 section('압축을 풀고 여세요','<ol class="steps"><li>ZIP 한 개를 저장하고 <b>모두 압축 풀기</b>를 누르세요. 파일 하나만 꺼내면 연결이 끊깁니다.</li><li>폴더 첫 화면의 <b>index.html</b>을 브라우저로 여세요. 휴대전화 파일 앱이 실행을 막으면 guide 폴더의 print 안에서 PDF를 여세요.</li><li>비행기 모드에서 재난 안내, 그림과 계산기를 다시 엽니다. 영상은 films 폴더에서도 볼 수 있습니다. 확인 후 통신을 다시 켜세요.</li></ol>')+
 notice('웹사이트 방문과 파일 저장은 다릅니다.','웹 방문 시 본문·음성·그림·계산기를 기기에 임시 저장합니다. 브라우저가 지우거나 저장 공간이 부족할 수 있어요. PDF와 영상은 이 화면에서 따로 저장하세요. 오프라인 파일은 새 판이 나오면 다시 받으세요.')+
 section('종이로 남기기',cards(printList,'pairs'))+
 section('미리 준비할 것','<p>영상 포함판에서도 외부 기관 원문과 전화 연결은 통신 상태에 따라 달라집니다. 대피소·길·연락처를 종이에 따로 적어 두세요.</p>');
}
const articleChecks=new Map();
function read(key,which){
 const info=BOOKS[key],top=topics.find(t=>t[0]===key);
 const html=info.html;
 let blocks=html.split(/(?=<h2>)/),lead=blocks.shift(),first=Number(which||0);
 if(!blocks.length){blocks=['<h2>본문</h2>'+lead];lead=''}
 const body=blocks.map((piece,i)=>{
  const m=piece.match(/^<h2>([\s\S]*?)<\/h2>/);
  if(!m)return piece;
  const origin=m[1].match(/^<a [\s\S]*?<\/a>$/);
  const title=origin?m[1].replace(/<[^>]*>/g,''):m[1];
  return fold('<h2>'+title+'</h2>',(origin?'<p>관련 글 · '+m[1]+'</p>':'')+piece.slice(m[0].length),i===first);
 }).join('');
 const target=top?['life','산촌 생활']:['library','자료실'];
 const next=topics[(topics.findIndex(t=>t[0]===key)+1)%topics.length];
 const film=FILMS.find(f=>f.related==='read/'+key);
 return heading(info.title,'',target)+'<div class="reading"><article class="reader"><div class="lead">'+lead+'</div><div class="toolbar">'+act('expand','모두 펼치기','ListChecks')+act('print','인쇄','Printer')+'</div>'+(html.includes('tick-line')?'<p class="hint noprint">항목을 누르면 표시됩니다. 같은 탭에서 글을 옮겨 다녀도 유지됩니다. 새로고침하기 전에 인쇄하세요.</p>':'')+'<div class="contents">'+body+'</div></article>'+
 '<aside><div class="side"><h2>함께 보기</h2>'+cards([...(film?[['#clip/'+film.id,'CirclePlay',film.title,'영상으로 보기']]:[]),[ '#read/'+next[0],next[1],next[2],next[3]],toolList[key==='field-trial'?6:['land','inside','housing'].includes(key)?1:key==='food'?3:['start','budget'].includes(key)?2:0],['#library','BookOpen','전체 자료실','PDF와 자세한 설명']])+'<a class="source" href="https://github.com/tomeido/korea-living-guide/blob/main/'+info.src+'">GitHub에서 원문 보기 '+icon('ArrowUpRight',16)+'</a></div></aside></div>';
}
function about(){
 const refs=ACTIONS.map(a=>[sourceOf(a[8]),a[1],a[3],(a[0]==='co'?'미국 CDC':a[0]==='no-water'?'도봉구 식용수 안내':'국민안전24')+' · 원문']);
 return heading('출처와 변경 기록','2026년 12월 15일에 확인한 자료를 바탕으로 개인이 만든 한국어 안내서입니다.')+
 notice('공식 구조 지침과 현장 판단이 먼저입니다.','현장 대피 명령과 당국의 수질·재난 안내를 따르세요. 이 안내서는 실시간 경보, 법적 허가, 수질 판정과 전기·건축 설계를 대신할 수 없습니다.')+
 section('재난 행동의 근거',cards(refs,'pairs')+'<p class="links"><a href="https://www.kdca.go.kr/bbs/kdca/263/305240/download.do#page=34">질병관리청 온열질환</a><a href="https://www.kdca.go.kr/bbs/kdca/46/311113/download.do">한랭질환</a><a href="https://www.cdc.gov/water-emergency/about/index.html">CDC 응급 식수</a><a href="https://www.who.int/teams/environment-climate-change-and-health/water-sanitation-and-health/environmental-health-in-emergencies/humanitarian-emergencies">WHO 재난 용수</a></p>')+
 section('조사와 계산',cards([['#read/method','Database','기상청·유럽연합 JRC 자료','2021~2023년 · 시간별 발전과 강수'],['#read/sources','BookOpen','주거와 생활비 조사','가격·기간·제도 출처'],['#read/start','Wallet','추가 설비 예산','구매 예시와 가정 구분'],['guide/lucide-license.txt','PenLine','Lucide 아이콘','ISC · MIT 이용 조건']],'pairs'))+
 section('저장과 개인정보','<p>회원 가입·광고·별도 분석 도구가 없습니다. 큰 글씨와 대비 설정, 준비표와 후보지 선택, 사흘 사용 기록은 사용 중인 브라우저에만 저장됩니다. 공용 기기에서는 점검을 마친 뒤 초기화하세요. 전기·물 시험과 3년 예산은 같은 탭에서 마지막으로 계산한 값만 임시로 기억합니다. 새로고침하거나 창을 닫기 전에 CSV로 보관하세요. 기기의 저장 정책에 따라 다시 열면 기록이 없을 수 있습니다.</p><p>웹 접속 시 호스팅 제공사인 <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub의 개인정보 처리방침</a>이 적용됩니다. 외부 출처와 오류 신고는 인터넷이 필요합니다. 공개 이슈에는 주소, 전화번호와 개인 진료 정보를 쓰지 마세요.</p>')+
 section('변경 기록','<p><b>2026.12.15 · 웹 공개판</b>　재난 행동 11종과 음성, 산촌집 설계와 3년 시험, 인쇄물 3종과 영상 6편을 추가했습니다. 기존 50쪽 주거 조사와 26쪽 자립 안내서, 두 계산기는 같은 주소에 보관합니다.</p>'+btn('https://github.com/tomeido/korea-living-guide/issues/new','오류 알리기','ExternalLink'));
}
function searchPage(q=''){
 return heading('안내서 검색','짧은 낱말을 입력해 보세요. 인터넷이 없어도 기기에 담긴 본문을 찾습니다.')+
 '<div class="search-input">'+icon('Search',26)+'<input id="query" type="search" maxlength="80" value="'+esc(q)+'" autocomplete="off" aria-label="검색어" placeholder="예) 단수, 배터리, 난방"></div><div class="tags">'+['식수','정전','냉장고','빈집','겨울','소음'].map(x=>'<button type="button" data-q="'+x+'">'+x+'</button>').join('')+'</div><p id="count" role="status"></p><div id="found"></div>';
}
function doSearch(){
 const q=$('#query').value.trim().toLocaleLowerCase('ko'),all=[];
 const terms=q.split(/\s+/);
 if(q){
  ACTIONS.forEach(a=>all.push(['#act/'+a[0],a[1],a[3]+' · '+a[4],a[5][0],a.flat(2).join(' ')+' 위기 긴급 재난 대피']));
  all.push(...toolList,...printList,...FILMS.map(f=>['#clip/'+f.id,'CirclePlay','영상 · '+f.title,f.summary,f.lines.join(' ')]));
  for(const [id,b] of Object.entries(BOOKS)){
    let entry=topics.find(t=>t[0]===id),sections=b.html.split(/(?=<h2>)/);
    let plain=sections.map(x=>x.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim());
    let where=plain.findIndex(x=>terms.every(t=>x.toLowerCase().includes(t)));
    let sample=plain[Math.max(0,where)],at=Math.max(0,sample.toLowerCase().indexOf(terms[0])-28);
    let frag=sample.slice(at,at+88);
    all.push(['#read/'+id+(where>0?'/'+(where-1):''),entry?.[1]||'BookOpen',esc(b.title),esc((at?'…':'')+frag+(at+88<sample.length?'…':'')),(entry?.[4]||'')+plain.join(' ')]);
  }
 }
 let hits=all.filter(row=>terms.every(t=>row.slice(2).join(' ').toLowerCase().includes(t)));
 hits=hits.map(h=>[h,terms.filter(t=>h[2].toLowerCase().includes(t)).length*5+(h[0].startsWith('#act/')?3:0)]).sort((a,b)=>b[1]-a[1]).map(v=>v[0]);
 $('#count').textContent=!q?'':hits.length?'검색 결과 '+hits.length+'개':'결과가 없습니다. 한 낱말로 줄여 보세요.';
 $('#found').innerHTML=q?cards(hits,'pairs'):quick();
}
function applyPrefs(){
 for(const id of ['large','contrast']){
  const on=!!restore(id,false);document.documentElement.classList.toggle(id,on);$('#'+id).setAttribute('aria-pressed',String(on));
 }
}
const displayError='<div class="notice alert">자료를 열 수 없습니다. 첫 화면에서 다시 골라 주세요.</div>';
let current='';
function render(){
 const link=route(location.hash);
 if(link==='app'){app.focus();return}
 const [page,k,sub]=link.split('/');
 const emergencyData=ACTIONS.find(a=>a[0]===k);
 const f=FILMS.find(a=>a.id===k);
 let body,active='';
 if(page==='home')body=home();
 else if(page==='now'){body=now();active='now'}
 else if(page==='act'&&emergencyData){body=emergency(emergencyData);active='now'}
 else if(page==='life'){body=life();active='life'}
 else if(page==='tools'){body=toolIndex();active='tools'}
 else if(['pack','sites','sim','cost','trial'].includes(page)){body=Calcs[page]();active='tools'}
 else if(page==='read'&&Object.hasOwn(BOOKS,k)){body=read(k,sub);active=topics.some(t=>t[0]===k)?'life':'library'}
 else if(page==='find'){body=searchPage(k||'')}
 else {
   active='library';
   body=page==='library'?library():page==='save'?savePage():page==='about'?about():page==='films'?heading('영상으로 배우기','1~3분 안에 핵심부터 듣고 자세한 글로 이어 갑니다.',['library','자료실'])+filmGrid(6,'h2'):page==='clip'&&f?clip(f):displayError+btn('#home','처음으로','House');
 }
 document.querySelectorAll('video,audio').forEach(node=>node.pause());
 app.innerHTML=body;
 $$('.nav a').forEach(a=>a.hash==='#'+active?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 document.title=page==='home'?'산촌의 하루 · 재난 대처와 산촌 자립생활':($('h1',app)?.innerText||'안내서')+' | 산촌의 하루';
 if($('#listen')){
  const audio=$('audio',app),b=$('#listen');
  const label=()=>b.innerHTML=audio.paused?icon('Volume2')+'듣기':icon('Pause')+'멈춤';
  b.onclick=()=>{if(audio.paused)audio.play().catch(()=>{b.textContent='음성 파일 확인 필요'});else audio.pause()};
  audio.onplay=audio.onpause=audio.onended=label;
 }
 if($('#expand'))$('#expand').onclick=()=>{
  const ds=$$('.contents details'),open=!ds.every(x=>x.open);ds.forEach(x=>x.open=open);$('#expand').innerHTML=icon('ListChecks')+(open?'모두 접기':'모두 펼치기');
 };
 if(page==='read'){
  const ticks=$$('.reader .tick-line input'),checklist=articleChecks.get(k)||[];
  ticks.forEach((el,i)=>{
   el.checked=!!checklist[i];
   el.onchange=()=>articleChecks.set(k,ticks.map(n=>n.checked));
  });
 }
 $$('.reader img').forEach(img=>{
  img.tabIndex=0;img.setAttribute('role','button');img.setAttribute('aria-pressed','false');
  img.onclick=()=>{img.setAttribute('aria-pressed',String(img.classList.toggle('fullsize')))};
  img.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();img.click()}};
 });
 if(page==='save')setupPin();
 if(page==='find'){
  $('#query').oninput=doSearch;$$('[data-q]').forEach(el=>el.onclick=()=>{$('#query').value=el.dataset.q;doSearch();$('#query').focus()});doSearch();
 }
 if(page==='clip'&&f&&$('video',app)){
   const vid=$('video',app);
   vid.addEventListener('error',()=>$('#video-hint').textContent='영상이 저장되지 않았거나 재생할 수 없습니다. 아래 대본을 읽거나 영상 포함판을 내려받으세요.');
   if(location.protocol==='file:'){
    // Local caption files can be blocked by file-origin policies. Use embedded cues.
    $('track',vid)?.remove();
    const tr=vid.addTextTrack('captions','한국어','ko');
    if(window.VTTCue&&f.cues){f.cues.forEach(([a,b,t])=>tr.addCue(new VTTCue(a,b,t)));tr.mode='disabled'}
   }
 }
 if(Calcs.init[page]&&Object.hasOwn(Calcs.init,page))Calcs.init[page]();
 watchTables();
 if(current||page!=='home')app.focus({preventScroll:true});
 current=link;window.scrollTo(0,0);
 if(page==='find')$('#query').focus({preventScroll:true});
 if(page==='read'&&sub!==undefined&&/^\d+$/.test(sub)){
  const t=$$('.contents details')[Number(sub)];if(t)requestAnimationFrame(()=>t.scrollIntoView({block:'start'}));
 }
}
$$('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
$('#find').onclick=()=>{if(location.hash==='#find')$('#query')?.focus();else location.hash='find'};
for(const id of ['large','contrast'])$('#'+id).onclick=()=>{save(id,!restore(id,false));applyPrefs()};
$('.skip').onclick=e=>{e.preventDefault();app.focus();app.scrollIntoView()};
document.addEventListener('click',e=>{
 if(e.target.closest('#print')){window.print();return}
 let a=e.target.closest('a');if(!a)return;
 if(a.getAttribute('href')===location.hash&&location.hash){e.preventDefault();window.scrollTo(0,0);app.focus({preventScroll:true})}
});
document.addEventListener('keydown',e=>{
 if(/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName))return;
 if(e.key==='/'&&!e.ctrlKey&&!e.metaKey){e.preventDefault();$('#find').click()}
});
$('#to-top').onclick=()=>{window.scrollTo(0,0);$('#header a').focus({preventScroll:true})};
window.addEventListener('scroll',()=>{$('#to-top').hidden=scrollY<750},{passive:true});
let folded=[];
addEventListener('beforeprint',()=>{folded=$$('main details:not([open])');folded.forEach(x=>x.open=true)});
addEventListener('afterprint',()=>{folded.forEach(x=>x.open=false);folded=[]});
window.addEventListener('hashchange',render);
applyPrefs();render();
function netmsg(s){$('#offline-note').textContent=s}
if(location.protocol==='file:')netmsg('기기에 저장한 파일입니다. 외부 출처는 인터넷이 필요합니다.');
else if('serviceWorker'in navigator){
 navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>netmsg('기본 본문과 비상 음성을 임시 저장했습니다. 오프라인 저장 화면에서 영상과 PDF를 확인하세요.')).catch(()=>netmsg('임시 저장이 되지 않았습니다. 오프라인 ZIP을 이용하세요.'));
}else netmsg('인터넷 없이 쓰려면 오프라인 ZIP을 받아 두세요.');
