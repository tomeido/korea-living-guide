"""Build the offline 2021–23 KST hourly solar and daily rain series. Python 3.10+. No API key."""
import calendar
import datetime as dt
import html
import json
from pathlib import Path
import re
import sys
from time import sleep
import urllib.request

ROOT = Path(__file__).resolve().parents[1]
CACHE = Path(sys.argv[1]) if len(sys.argv)>1 else Path.home()/'.cache'/'mountain-guide'
CACHE.mkdir(exist_ok=True, parents=True)
# Rounded points near the town, not surveyed properties or exact gauge locations.
PLACES = [(133,'대전',36.35,127.38), (212,'홍천',37.69,127.88),
          (221,'제천',37.16,128.19), (247,'남원',35.42,127.39),
          (271,'봉화',36.94,128.91), (289,'산청',35.41,127.88)]
YEARS = range(2021,2024)

def fetch(url,key):
    dest=CACHE/key
    if dest.exists():
        return dest.read_text(encoding='utf8')
    for attempt in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent':'Korea-Living-Guide/1.0'}), timeout=90) as req:
                s=req.read().decode('utf8')
                if 'weather_table' not in s and '"hourly"' not in s:
                    raise ValueError('unexpected response')
                dest.write_bytes(s.encode())
            sleep(.5)
            return s
        except (OSError,ValueError):
            if attempt==2: raise
            sleep(3+attempt*2)

def rain(station,name,year):
    u=f'https://www.weather.go.kr/w/weather/land/past-obs/obs-by-element.do?stn={station}&yy={year}&obs=21'
    src=fetch(u,f'{station}-{year}.html')
    selected=re.findall('selected="selected">(.+?)</option>',src)
    assert name in selected[0] and selected[1:3]==[str(year)+'년','강수량'],selected
    body=src.split('id="weather_table"')[1].split('<tbody>')[1].split('</tbody>')[0]
    rows=[re.findall('<span>(.*?)</span>',r) for r in re.findall('<tr.*?>(.*?)</tr>',body,re.S)]
    totals=rows.pop()
    assert len(rows)==31 and all(len(r)==13 and r[0]==str(d)+'일' for d,r in enumerate(rows,1))
    values=[]
    for m in range(1,13):
        start=len(values)
        for d in range(calendar.monthrange(year,m)[1]):
            # Blank and trace amounts never produce usable water in this model.
            v=html.unescape(rows[d][m]).strip()
            values.append(round(float(v or 0)*10))
        assert sum(values[start:])==round(float(totals[m])*10), (name,year,m)
    assert len(values)==365 and max(values)>100 and min(values)==0
    return values

def solar(station,lat,lon):
    # Include the previous December 31 for the first KST morning.
    url=('https://re.jrc.ec.europa.eu/api/v5_3/seriescalc?'
         f'lat={lat}&lon={lon}&raddatabase=PVGIS-ERA5&startyear=2020&endyear=2023'
         '&angle=35&aspect=0&pvcalculation=1&peakpower=1&loss=14&outputformat=json')
    series=json.loads(fetch(url,f'{station}-2020-23.json'))['outputs']['hourly']
    assert len(series)==1461*24
    days={}
    for rec in series:
        t=dt.datetime.strptime(rec['time'],'%Y%m%d:%H%M')+dt.timedelta(hours=9)
        if t.year in YEARS:
            hourly=days.setdefault(t.date(),[])
            assert t.minute==30 and t.hour==len(hourly) and rec['P']>=0
            hourly.append(rec['P'])
    assert len(days)==1095 and all(len(h)==24 for h in days.values())
    daily=[round(sum(days[k])) for k in sorted(days)]
    hourly=[round(x*100) for k in sorted(days) for x in days[k]]
    assert all(abs(sum(hourly[j*24:(j+1)*24])-n*100)<=51 for j,n in enumerate(daily))
    return daily,hourly

def main():
    out=[]
    for sn,name,lat,lon in PLACES:
        p,h=solar(sn,lat,lon)
        r=sum((rain(sn,name,y) for y in YEARS),[])
        out.append(dict(station=sn,name=name,lat=lat,lon=lon,pv=p,mm10=r,pv100=h))
        print(name,'annual kWh/kWp, mm',[(round(sum(p[i:i+365])/1000),round(sum(r[i:i+365])/10,1)) for i in (0,365,730)],flush=True)
    payload='// KST 2021–23. EC JRC PVGIS daily Wh/kWp and hourly 0.01 Wh/kWp. KMA daily 0.1 mm. See guide/chapters/method.md\nwindow.WEATHER='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';\n'
    (ROOT/'guide'/'weather.js').write_bytes(payload.encode())

if __name__=='__main__':
    main()
