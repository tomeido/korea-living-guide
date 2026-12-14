"""Build static emergency fallback, versioned asset list and offline ZIPs from reviewed files."""
from pathlib import Path
from hashlib import sha256
from html import escape
import re,json,zipfile
R=Path(__file__).resolve().parents[1]
G=R/'guide'
def read(name):return (R/name).read_text(encoding='utf8')
def write(name,txt):(R/name).write_bytes(txt.encode('utf8'))
def fallback():
    cards=json.loads(read('guide/actions.js').split('=',1)[1].rstrip(';\n'))
    html=['<h1>산촌의 하루</h1><p>재난문자와 현장 지시를 먼저 따르세요. 구조·구급은 <a href="tel:119">119</a>, 경찰은 <a href="tel:112">112</a>입니다.</p>',
          '<p><a href="guide/print/first.pdf">A4 비상 행동표</a> · <a href="guide/print/systems.pdf">전기와 물 수첩</a> · <a href="guide/print/home.pdf">산촌집 수첩</a></p>',
          '<p>화면이 바뀌지 않아도 아래 제목을 열어 행동 순서를 보거나 음성을 들을 수 있습니다. 계산과 검색은 자바스크립트를 사용합니다.</p>']
    for ident,_,title,name,urgent,steps,dont,leave,after,key in cards:
        items=''.join('<li>'+escape(step)+'</li>' for step in steps)
        html.append(f'<details><summary>{escape(name)} · {escape(urgent)}</summary><div class="fold"><ol>{items}</ol><p><b>{escape(dont)}</b></p><p>{escape(leave)}</p><audio controls preload="none" aria-label="{escape(name)} 듣기" src="guide/audio/{ident}.mp3" style="max-width:100%"></audio></div></details>')
    write('index.html',re.sub(r'(?s)<!-- BASIC START -->.*?<!-- BASIC END -->','<!-- BASIC START -->\n'+'\n'.join(html)+'\n<!-- BASIC END -->',read('index.html')))
def selected_files():
    keys=read('tools/offline-files.txt').splitlines()
    for k in keys:
        if not re.fullmatch('[a-zA-Z0-9_/.-]+',k) or '..' in k or not (R/k).resolve().is_relative_to(R) or not (R/k).is_file():
            raise ValueError(k)
    assert len(keys)==len(set(keys))
    return keys
def worker(files):
    assets=[s for s in files if not s.endswith(('.pdf','.mp4','.md','.py')) and s!='guide/art/share.jpg']
    body=read('tools/worker.js').replace('__FILES__',json.dumps(assets,ensure_ascii=False,indent=1))
    optional=[s for s in files if s.endswith(('.mp4','.pdf'))]
    body=body.replace('__OPTIONAL__',json.dumps(optional,ensure_ascii=False,indent=1))
    checksums={key:sha256((R/key).read_bytes()).hexdigest() for key in optional}
    body=body.replace('__MEDIA_HASHES__',json.dumps(checksums,indent=1))
    h=sha256(body.encode())
    for key in assets+optional:h.update((R/key).read_bytes())
    write('sw.js',body.replace('__REVISION__',h.hexdigest()[:16]))
    print('Cache:',len(assets),sum((R/name).stat().st_size for name in assets))
def archive(files,kind):
    label='읽기판' if kind=='reading' else '영상 포함판'
    notes=f"""산촌의 하루 · {label}

압축을 모두 푼 뒤 index.html을 여세요. 폴더의 이름과 구조를 유지하세요.
본문을 볼 수 없으면 guide/print의 PDF를 여세요.
first.pdf는 비상 행동표, systems.pdf는 전기와 물, home.pdf는 집과 땅에 관한 수첩입니다.
상황별 듣기는 guide/audio에 있습니다. 위급할 때는 안전한 곳에서 119에 신고하세요.
"""
    notes+='읽기판에는 영상 대본과 자막이 있고 동영상은 빠집니다.\n' if kind=='reading' else '영상과 자막은 guide/films에 있습니다.\n'
    notes+='2026.12.15 기준입니다. 새 판과 외부 자료는 인터넷이 필요합니다.\nhttps://tomeido.github.io/korea-living-guide/\n'
    with zipfile.ZipFile(G/(kind+'.zip'),'w') as z:
        def add(name,b):
            zi=zipfile.ZipInfo(name,(2026,12,15,0,0,0))
            zi.compress_type=zipfile.ZIP_DEFLATED
            z.writestr(zi,b)
        add('처음읽기.txt',notes.replace('\n','\r\n').encode('utf-8-sig'))
        for key in files:
            if kind=='reading' and key.endswith('.mp4'):continue
            body=(R/key).read_bytes()
            if key=='index.html':
                body=body.replace(b'<html lang="ko">',('<html lang="ko" data-edition="'+kind+'">').encode())
            add(key,body)
    print(label,(G/(kind+'.zip')).stat().st_size)
if __name__=='__main__':
    fallback()
    files=selected_files()
    worker(files)
    for kind in ('reading','complete'):archive(files,kind)
