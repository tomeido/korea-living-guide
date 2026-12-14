/* Run from the repository root. Use marked and lucide locally. */
const fs=require('fs'),path=require('path').posix,{pathToFileURL}=require('url');
const {readFileSync:read,writeFileSync:write}=fs;
const icons='Mountain TriangleAlert House Sun Moon CloudSun ArrowRight ArrowLeft ArrowUp ArrowDown ArrowUpRight Download Menu X CircleHelp CircleCheck CircleX Phone PhoneCall Play CirclePlay Pause FileText Printer Search Type Contrast BookOpen ChevronRight ChevronDown Flame TreePine Activity Waves PlugZap Droplets Snowflake Radio Wind MapPinned MapPin MapPinCheck Map Calendar CalendarDays Clock Clock3 Check CheckCheck CircleArrowRight ClipboardList ShieldCheck HeartHandshake BatteryCharging BatteryFull Zap LampDesk Laptop ThermometerSun ThermometerSnowflake Lightbulb Coffee Sofa BedDouble Utensils CookingPot Leaf HeartPulse Ear Volume2 VolumeX Calculator ChartNoAxesCombined ChartColumn Currency Banknote Coins Wallet LayoutGrid Grid2X2 Warehouse ShoppingBasket Store Wheat Sprout Wifi WifiOff Router MonitorPlay Bike Car Tractor Settings2 SlidersHorizontal RotateCcw BookMarked ListChecks FileDown FileArchive FolderDown Package PenLine SquarePen Pencil NotebookPen Bookmark CheckSquare Info Headphones AudioLines ExternalLink Link GitFork Share2 Github Video Eye EyeOff Users RoundArrowRight TentTree BriefcaseBusiness Sunrise Trees Fence CloudRain CloudOff Timer HardHat FileSpreadsheet Cctv Droplet GlassWater CircleAlert ClipboardCheck Plus Minus Copy Hand ScrollText Building2 Database ArrowDownToLine Path Navigation UserRound UserRoundCheck CloudLightning ScanLine Snowflake BellRing Backpack HousePlug ForkKnife HousePlus Umbrella Gauge ShieldAlert ShowerHead CookingPot HouseWifi Rainbow'.split(' ');
const L=require('lucide'),out={};
for(let name of new Set(icons)){
 if(!L[name])continue;
 out[name]=L[name].map(([tag,a])=>'<'+tag+' '+Object.entries(a).map(([k,v])=>k+'="'+v+'"').join(' ')+'/>').join('');
}
write('guide/icons.js','// Lucide. See guide/lucide-license.txt\nwindow.GLYPHS='+JSON.stringify(out)+';\n');
const key=f=>f==='README.md'?'original':f==='SOURCES.md'?'sources':(f.startsWith('offgrid/')?'field-':'')+path.basename(f,'.md').toLowerCase();
const files=['README.md','SOURCES.md','checklist/visit.md',...['guide/chapters','docs','offgrid'].flatMap(d=>fs.readdirSync(d).filter(f=>f.endsWith('.md')).map(f=>d+'/'+f))];
function internal(src,from){
 let url=src.replace(/^https:\/\/(?:github\.com\/tomeido\/korea-living-guide\/(?:raw|blob)\/main\/|tomeido\.github\.io\/korea-living-guide\/)/,'/');
 if(/^(https?:|#|mailto:|tel:)/i.test(url))return url;
 const [ref,frag='']=url.split('#');
 const f=(ref.startsWith('/')?ref.slice(1):path.join(path.dirname(from),ref))||'index.html';
 if(f==='index.html')return '#'+(frag||'home');
 if(f.endsWith('.md')&&files.includes(f))return '#read/'+key(f);
 if(!fs.existsSync(f)&&!f.match(/guide\/(print|films|.*zip)/)) console.warn('Missing:',f,'from',from);
 return f+(frag?'#'+frag:'');
}
(async()=>{
 const {marked}=await import(pathToFileURL(require.resolve('marked')).href);
 const lib={};
 for(const src of files){
   let md=read(src,'utf8').replace(/^\uFEFF/,'');
   if(src==='README.md'&&md.includes('<!-- ORIGINAL -->'))md=md.split('<!-- ORIGINAL -->')[1].trimStart().replace(/^## /,'# ');
   const title=md.match(/^# (.+)$/m)?.[1].trim()||key(src);
   if(lib[key(src)])throw Error(src);
   let count=0;
   let html=marked.parse(md.replace(/^# (.+)$/m,'')).replace(/(src|href)="([^"]+)"/g,(m,k,s)=>k+'="'+internal(s,src)+'"')
    .replace(/<table>([\s\S]*?)<\/table>/g,(_,inner)=>{
      const heading=(inner.match(/<thead>([\s\S]*?)<\/thead>/)?.[1]||'').replace(/<[^>]+>/g,' ').trim().replace(/\s+/g,' ').slice(0,74).replace(/"/g,'&quot;');
      return '<div class="table-wrap" tabindex="0" role="region" aria-label="표 '+(++count)+' · '+heading+' · 좌우로 스크롤"><table>'+inner+'</table></div>';
    })
    .replace(/<li><input disabled="" type="checkbox"> (.*?)<\/li>/g,'<li class="tick-line"><label class="check"><input type="checkbox"><span>$1</span></label></li>')
    .replace(/<img /g,'<img loading="lazy" ')
    .replace(/<a href="https?:/g,m=>'<a rel="noreferrer" href="'+m.split('"')[1]);
   lib[key(src)]={title,src,html};
 }
 write('guide/library.js','// Offline edition. Rebuild with node tools/library.cjs\nwindow.BOOKS='+JSON.stringify(lib)+';\n');
 console.log(files.length,'chapters',Object.keys(out).length,'icons');
})();