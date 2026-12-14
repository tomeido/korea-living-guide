# 지역별 자립 시험의 자료와 계산식

**발전은 날씨를 이용해 추정했고, 강수량은 기상청 관측을 썼습니다.** 아래 결과는 특정 집의 시공 보증이나 앞으로 올 재난의 예측에 사용할 수 없습니다. 자료 확인일은 2026년 12월 15일입니다.

## 여섯 지역에서 같은 설비를 쓴 결과

[자립 계산기](../../index.html#sim)에서 장기 절약, 3년 연속, 하루 안전수 보충 28L로 놓았습니다. 발전 400W, 배터리 1,024Wh, 안전수 160L, 청소수 250L, 집수면 20㎡, 하루 20L와 10L 사용 조건입니다.

| 기상청 지점 | 발전 좌표 | 연 발전 | 최소 연 강수 | 청소수 부족 | 중단 시험 전기 부족 |
|---|---|---:|---:|---:|---:|
| [대전 133](https://www.weather.go.kr/w/weather/land/past-obs/obs-by-element.do?stn=133&yy=2023&obs=21) | [36.35, 127.38](https://re.jrc.ec.europa.eu/api/v5_3/seriescalc?lat=36.35&lon=127.38&raddatabase=PVGIS-ERA5&startyear=2020&endyear=2023&angle=35&aspect=0&pvcalculation=1&peakpower=1&loss=14&outputformat=json) | 1406 | 1109.5 | 260일 | 16일 |
| [홍천 212](https://www.weather.go.kr/w/weather/land/past-obs/obs-by-element.do?stn=212&yy=2023&obs=21) | [37.69, 127.88](https://re.jrc.ec.europa.eu/api/v5_3/seriescalc?lat=37.69&lon=127.88&raddatabase=PVGIS-ERA5&startyear=2020&endyear=2023&angle=35&aspect=0&pvcalculation=1&peakpower=1&loss=14&outputformat=json) | 1408 | 950.3 | 268일 | 14일 |
| [제천 221](https://www.weather.go.kr/w/weather/land/past-obs/obs-by-element.do?stn=221&yy=2023&obs=21) | [37.16, 128.19](https://re.jrc.ec.europa.eu/api/v5_3/seriescalc?lat=37.16&lon=128.19&raddatabase=PVGIS-ERA5&startyear=2020&endyear=2023&angle=35&aspect=0&pvcalculation=1&peakpower=1&loss=14&outputformat=json) | 1407 | 1162.2 | 253일 | 14일 |
| [남원 247](https://www.weather.go.kr/w/weather/land/past-obs/obs-by-element.do?stn=247&yy=2023&obs=21) | [35.42, 127.39](https://re.jrc.ec.europa.eu/api/v5_3/seriescalc?lat=35.42&lon=127.39&raddatabase=PVGIS-ERA5&startyear=2020&endyear=2023&angle=35&aspect=0&pvcalculation=1&peakpower=1&loss=14&outputformat=json) | 1406 | 811.4 | 262일 | 15일 |
| [봉화 271](https://www.weather.go.kr/w/weather/land/past-obs/obs-by-element.do?stn=271&yy=2023&obs=21) | [36.94, 128.91](https://re.jrc.ec.europa.eu/api/v5_3/seriescalc?lat=36.94&lon=128.91&raddatabase=PVGIS-ERA5&startyear=2020&endyear=2023&angle=35&aspect=0&pvcalculation=1&peakpower=1&loss=14&outputformat=json) | 1427 | 1014.3 | 262일 | 16일 |
| [산청 289](https://www.weather.go.kr/w/weather/land/past-obs/obs-by-element.do?stn=289&yy=2023&obs=21) | [35.41, 127.88](https://re.jrc.ec.europa.eu/api/v5_3/seriescalc?lat=35.41&lon=127.88&raddatabase=PVGIS-ERA5&startyear=2020&endyear=2023&angle=35&aspect=0&pvcalculation=1&peakpower=1&loss=14&outputformat=json) | 1438 | 971.4 | 271일 | 15일 |

연 발전은 기준 패널 1kWp당 연평균 kWh로 현장 추가 손실 적용 전입니다. 최소 연 강수량은 3년 중 가장 적게 온 한 해의 mm입니다. 지점 이름은 2023년 기상청 표, 좌표는 유럽연합 JRC의 시간별 출력 자료에 연결됩니다. 기상청 화면에서 연도를 2021년과 2022년으로 바꾸면 나머지 기간도 확인할 수 있습니다.

- **평상 시험**에서 전기와 안전수 부족은 여섯 지점 모두 0일입니다. 청소수는 253~271일 부족합니다. 겨울에 빗물을 받지 않는 가정의 영향이 큽니다. 청소수 부족을 음용수 고갈로 해석하지 마세요. 표의 물 부족은 평상 시험입니다.
- **중단 시험**은 매년 1월 15일부터 발전 7일과 급수·집수 14일을 동시에 끊습니다. 오른쪽 끝 열은 이때의 3년 전기 부족 일수입니다. 안전수는 하루 28L 보충 시 18일, 20L 보충 시 34일 부족합니다. 시험 시작 때만 통을 가득 채웁니다.
- **그늘 시험**은 대전에서 중단 시험을 끄고 현장 발전 비율을 70%에서 35%로 낮춥니다. 전기 부족이 0일에서 3일로 늘어납니다. 낮은 겨울 해와 전선·나무 그림자를 현장에서 확인해야 합니다.

## 발전량과 배터리

유럽연합 집행위원회 공동연구센터(EC JRC)의 [PVGIS 5.3](https://joint-research-centre.ec.europa.eu/photovoltaic-geographical-information-system-pvgis/using-pvgis-5/pvgis-5-user-manual_en) ERA5 기반 시간별 발전 모의값을 사용합니다. 대표 좌표, 고정식 남향 35도, 결정질 실리콘, 기준 설비 1kWp, 시스템 손실 14%, 수치지형의 지평선을 적용합니다. 건물과 나무에 의한 가까운 그늘과 눈 덮임은 현장 보정이 필요합니다.

- 2020~2023년 UTC 자료에서 한국 표준시로 9시간을 더해 2021년 1월 1일부터 2023년 12월 31일까지 하루 24개씩 합산했습니다. 첫날 아침이 잘리지 않도록 앞 연도도 읽었습니다. 하루 Wh를 정수로 반올림했습니다.
- 패널 하루 출력 = 기준 Wh × 패널 W ÷ 1,000 × 현장 발전 비율 × 0.85입니다. 0.85는 독립 충전·변환의 추가 가정입니다. 현장 비율 70%도 가정입니다. 현장 발전 실측이 있으면 같은 손실을 두 번 빼지 않도록 조정합니다.
- 출력 기준 저장 한도 = 표시 Wh × 사용 가능 비율입니다. 처음 충전율은 여기에 곱합니다. 매일 잔량과 발전을 합쳐 수요를 빼고, 0 아래는 부족량, 저장 한도 위는 버린 발전으로 기록합니다. 1년씩 따로 돌리면 매번 초기화됩니다.
- 하루 수요 = 전화·조명 + 노트북 25W × 시간 + 통신 7W × 시간 + 냉장고 + 대기 + 펌프 + 기타입니다. 11~3월은 제어·순환, 6~9월은 환기 등 계절 사용량을 더합니다. 전기 온수는 매일, 방 난방은 겨울에 선택한 만큼 더합니다.
- 하루 안에서 먼저 방전되거나 출력 상한에 걸리는 현상, 계절별 배터리 온도와 노화, 충전 전압 및 전류, 인버터 기동은 계산하지 않습니다. **부족 0일이어도 현장 시험은 필요합니다.** 30W급 USB 입력 제한은 [별도 계산기](../../offgrid/index.html)를 쓰세요.

[PVGIS 자료 이용 조건](https://joint-research-centre.ec.europa.eu/photovoltaic-geographical-information-system-pvgis/general-information/usage-conditions-data-protection_en)

## 장비를 사기 전에 사용량 줄이기

장기 절약형의 겨울 전기는 이동수단을 따로 충전하지 않으면 하루 256Wh입니다. 대전, 안전수 보충 28L, 매년 7일 무발전과 14일 단수 조건을 비교합니다. 아래 표는 실제 제품 권장량이나 현장 설계치가 아닙니다.

| 이동 충전 | 겨울 하루 | 3년 전기 부족 | 처음 가득 찬 배터리 가정의 이론 용량 |
|---|---:|---:|---:|
| 없음 | 256Wh | 16일 | 2,663Wh |
| 전기자전거 | 336Wh | 22일 | 3,563Wh |
| 전기스쿠터 | 556Wh | 49일 | 6,039Wh |

충전량은 편도 5km, 월 20회 왕복을 30일로 나눈 수치입니다. 사용량을 따로 넣을 때는 중복 계산을 피하세요. 하루가 끝날 때마다 어제의 누적 부족량에 오늘의 수요를 더하고 발전량을 뺍니다. 0보다 작으면 0부터 다시 시작합니다. 가장 큰 누적 부족량을 사용 가능 비율로 나누고 Wh 단위로 올렸습니다. 물은 같은 방법으로 현재 전원에서 펌프가 멈춘 날을 반영합니다. 전체 공급이 사용보다 적다면 저장통만 늘려서는 장기 자급을 유지할 수 없습니다.

## 마실 물과 청소수

강수량은 기상청 날씨누리의 지상 과거관측 중 일강수량입니다. 6지점 × 3년 × 12개월을 월 합계와 대조했습니다. 빈칸과 흔적 강수는 집수 0으로 두고 강수량을 0.1mm 단위로 보관했습니다. 기상청의 관측 자료를 용도에 맞게 가공했습니다. [기상청 자료 정책](https://www.weather.go.kr/kma/guide/copyright.jsp)

- 안전수는 매일 쓸 만큼 보충분부터 이용하고 남으면 통 용량까지 저장합니다. 공급이 끊기면 저장분을 씁니다. 회복 시간은 빈 통 용량을 하루 순잉여량으로 나눈 뒤 올림한 값입니다.
- 전동 펌프를 쓰면 **하루 전력에 부족분이 조금만 있어도 그날 보충량은 0L**로 두는 보수적 시험입니다. 공급 중지일에도 펌프 전력 몫은 다른 데 쓰지 않습니다. 직접 손으로 받거나 중력으로 받으면 펌프를 0Wh로 두세요.
- 청소수로 모이는 양 = 집수면 ㎡ × (강수량에서 첫물 mm를 뺀 양, 최저 0) × 회수 비율입니다. 하루에 첫물을 한 번 뺍니다. 통이 넘친 양부터 빼고 사용합니다. 12~2월은 기본적으로 집수 중지입니다. 강설과 강우를 정확히 구분하지 않습니다. 실내 등 결빙을 피한 저장만 가정합니다.
- 목욕·세탁·수세식 화장실·텃밭·여과 손실과 더위로 늘어나는 물은 직접 측정해 사용량에 더합니다. 청소수 물량으로 안전수 적합 여부를 판단할 수 없습니다.

## 열과 비용

물 1L를 1℃ 높이는 데 약 1.163Wh의 열을 가정합니다. 연료식 난방은 겨울 151일, 연료 온수는 365일의 유효 열량을 더하고 열효율로 나눕니다. 단가는 배달된 연료 가격을 같은 단위의 연료 열량(kWh)으로 나눈 값입니다. 기본 100원은 입력 방법을 보여 주는 숫자입니다. 계량한 연료비는 [3년 예산표](../../index.html#cost)의 월 연료비에 직접 넣어야 합니다.

비용 비교의 주택·공사 금액은 견적이 없는 연습용 가정입니다. [단계별 예산](start.md), [주택 공고와 계약 조건](land.md), [이동 가정](../../docs/budget.md)을 대조하세요. 실제 돈으로 계약하기 전에 같은 항목의 서면 견적과 회수액 0원 조건을 모두 검토하세요.

[산출용 일별 자료](../weather.js) · [계산 코드](../model.js) · [자료 수집 코드](../../tools/weather.py)
