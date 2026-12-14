'use strict';
const $=(q,node=document)=>node.querySelector(q);
const $$=(q,node=document)=>Array.from(node.querySelectorAll(q));
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nf=(x,d=1)=>Number(x).toLocaleString('ko-KR',{maximumFractionDigits:d});
const icon=(key,size=22)=>'<svg width="'+size+'" height="'+size+'" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+(GLYPHS[key]||GLYPHS.CircleHelp)+'</svg>';
const arrow=()=>icon('ChevronRight',19);
const btn=(url,t,i='ArrowRight',cls='plain')=>'<a class="btn '+cls+'" href="'+esc(url)+'">'+icon(i)+'<span>'+t+'</span></a>';
const act=(id,t,i='ArrowRight',cls='plain')=>'<button type="button" class="btn '+cls+'" id="'+id+'">'+icon(i)+'<span>'+t+'</span></button>';
const heading=(t,description='',parent=[],tools='')=>'<div class="crumb"><a href="#home">처음</a>'+ (parent.length?arrow()+'<a href="#'+parent[0]+'">'+parent[1]+'</a>':'')+arrow()+'<span>'+t+'</span></div><div class="title-area"><div><h1>'+t+'</h1>'+(description?'<p class="lede">'+description+'</p>':'')+'</div>'+tools+'</div>';
const fold=(t,html,open=false)=>'<details'+(open?' open':'')+'><summary>'+t+'</summary><div class="fold">'+html+'</div></details>';
const choices=(arr,val)=>arr.map(([x,t])=>'<option value="'+esc(x)+'"'+(String(x)===String(val)?' selected':'')+'>'+esc(t)+'</option>').join('');
const cards=(items,cls='')=>'<div class="card-list '+cls+'">'+items.map(([dest,i,t,sub])=>'<a class="list-item" href="'+esc(dest)+'"><span class="tile">'+icon(i,25)+'</span><span><strong>'+t+'</strong>'+(sub?'<small>'+sub+'</small>':'')+'</span>'+arrow()+'</a>').join('')+'</div>';
const notice=(title,t,warn=false)=>'<div class="notice'+(warn?' alert':'')+'">'+icon(warn?'TriangleAlert':'Info',23)+'<div><strong>'+title+'</strong>'+(t?'<p>'+t+'</p>':'')+'</div></div>';
const section=(t,html,more='')=>'<section class="block"><div class="section-top"><h2>'+t+'</h2>'+more+'</div>'+html+'</section>';
const dataTable=(heads,rows,label='계산 결과',cls='')=>'<div class="table-wrap" tabindex="0" role="region" aria-label="'+esc(label)+' · 좌우로 스크롤"><table class="'+cls+'"><thead><tr>'+heads.map(t=>'<th scope="col">'+t+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr><th scope="row">'+row[0]+'</th>'+row.slice(1).map(t=>'<td>'+t+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
let tableObserver=null;
function watchTables(){
 const mark=el=>el.classList.toggle('wide',el.scrollWidth>el.clientWidth+1);
 if(window.ResizeObserver){
  if(!tableObserver)tableObserver=new ResizeObserver(items=>items.forEach(({target})=>mark(target)));
  tableObserver.disconnect();
  $$('.table-wrap').forEach(el=>tableObserver.observe(el));
 }else $$('.table-wrap').forEach(mark);
}
const memory=new Map();
function save(k,v){memory.set(k,v);try{localStorage.setItem('mountain3.'+k,JSON.stringify(v));return true}catch{return false}}
function restore(k,f){if(memory.has(k))return memory.get(k);try{return JSON.parse(localStorage.getItem('mountain3.'+k))??f}catch{return f}}
function download(name,type,txt){
 const a=document.createElement('a');a.download=name;a.href=URL.createObjectURL(new Blob([txt],{type}));document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000);
}
function csv(name,rows){
 const value=x=>'"'+String(typeof x==='number'?+x.toFixed(6):x).replace(/"/g,'""')+'"';
 download(name+'.csv','text/csv;charset=utf-8','\ufeff'+rows.map(row=>row.map(value).join(',')).join('\r\n')+'\r\n');
}
const safetyBase='https://www.safekorea.go.kr/safekorea-kor/acts/nacts/action-guide.do?category=';
const sourceOf=key=>key==='co'?'https://www.cdc.gov/carbon-monoxide/about/index.html':key==='water'?'https://www.dobong.go.kr/Contents.asp?code=10010083&tab=10':safetyBase+key+'&menuSn=4';
