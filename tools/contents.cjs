const path=require('path'),fs=require('fs'),root=path.resolve(__dirname,'..');
global.window=global;
for(let name of ['actions','films'])require(path.join(root,'guide',name+'.js'));
const domain='https://tomeido.github.io/korea-living-guide/';
const safety='https://www.safekorea.go.kr/safekorea-kor/acts/nacts/action-guide.do?category=';
const source=k=>k==='co'?'https://www.cdc.gov/carbon-monoxide/about/index.html':k==='water'?'https://www.dobong.go.kr/Contents.asp?code=10010083&tab=10':safety+k+'&menuSn=4';
let s='# 산촌의 하루 · 재난 행동과 자립생활\n\n[웹에서 보기]('+domain+') · [한 장 행동표](print/first.pdf) · [전기와 물 수첩](print/systems.pdf) · [산촌집 설계 수첩](print/home.pdf)\n\n**재난문자와 현장 지시가 먼저입니다.** 위급하면 안전한 곳에서 119에 신고하세요. 경찰은 112입니다. 신고할 때는 주소나 가까운 표지, 무슨 일인지, 다치거나 갇힌 사람이 있는지부터 말합니다.\n\n';
s+='## 지금 필요한 행동\n\n'+ACTIONS.map(a=>'['+a[3]+'](#'+a[0]+')').join(' · ')+'\n\n';
for(let [id,i,t,name,h,list,no,when,after,src] of ACTIONS){
 s+='<a name="'+id+'"></a>\n\n### '+name+' · '+h+'\n\n'+list.map((x,i)=>(i+1)+'. '+x).join('\n')+'\n\n**'+no+'** '+when+'\n\n[한국어로 듣기]('+domain+'#act/'+id+') · [MP3](audio/'+id+'.mp3) · [행동 근거]('+source(src)+')\n\n';
}
s+='## 평소에 읽을 글\n\n[사흘 사용 기록]('+domain+'#trial) · [시간별 전기와 물]('+domain+'#sim) · [세 가지 예산](chapters/start.md) · [집 고르기](chapters/land.md) · [발전](chapters/energy.md) · [식수와 빗물](chapters/safe-water.md) · [겨울](chapters/winter.md) · [평면도](chapters/inside.md) · [식량](chapters/food.md) · [통신과 취미](chapters/signal.md) · [자료와 방법](chapters/method.md)\n\n## 처음 보는 사람을 위한 영상\n\n';
for(let f of FILMS)s+='- ['+f.title+']('+domain+'#clip/'+f.id+') · [MP4](films/'+f.id+'.mp4) · [한국어 자막](films/'+f.id+'.vtt)\n';
s+='\n자료 확인 2026년 12월 15일 · [질병관리청 온열질환](https://www.kdca.go.kr/bbs/kdca/263/305240/download.do#page=34) · [한랭질환](https://www.kdca.go.kr/bbs/kdca/46/311113/download.do#page=12) · [CDC 응급 식수](https://www.cdc.gov/water-emergency/about/index.html) · [전체 근거와 변경 내역]('+domain+'#about)\n';
fs.writeFileSync(path.join(root,'guide','README.md'),s);
