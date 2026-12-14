# 조사 출처와 데이터 읽는 법

2026년 12월 15일 확인. 자료 게시일과 갱신일이 서로 다르다. 공공기관 요금표, 법령, 사업자 표시가와 가정에 근거한 예산은 문서 안에서 구분했다. 실제 계약일의 요금·자격·공사 견적을 우선한다.

## 원자료

- [시장 통계](data/market2.csv) · 69개 지역. URL은 해당 지역의 갱신형 페이지다. count는 계약 수, deposit_median과 rent_median은 별도 중앙값, p25·p75는 월세 사분위수다.

- [개별 월세 사례](data/rents.csv)와 [시군별 집계·링크](data/market.csv) · 25개 지역. 표본 추출 기준과 한계는 [자료 설명](docs/market.md)에 있다.

- [주거 지원](data/regions.csv) · 21개 시군의 과거 공고 또는 시설 정보다. 보증금 공란은 미확인이다.

- [설비 가격](data/equipment.csv) · 단품 표시가와 링크를 기록했다. 재고와 배송비를 확인한다.

- [주거비 계산](data/costs.csv)과 [교통비 계산](data/mobility.csv) · 원 단위이며 [가정](docs/budget.md)과 [HTML 계산기](calculator/index.html)에 공개된 산식을 사용했다.

- [Natural Earth](https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-0-countries/) 지형 윤곽을 사용한 [후보 지도](diagrams/map.png)는 위치 안내용이다. 좌표와 그림은 측량·건축 자료로 사용할 수 없다.

## [36개월 계산기 사용법과 예산 근거](docs/budget.md)

- [계산기 내려받기](https://github.com/tomeido/korea-living-guide/raw/main/calculator/index.html)

- [남원 모집 사례](https://www.rda.go.kr/board/board.do?boardId=farmlcltinfo&currPage=4&dataNo=100000813268&mode=updateCnt&prgId=day_farmlcltinfoEntry&searchEDate=&searchKey=&searchSDate=&searchVal=)

- [이동식 주택 판매사](https://www.dsct.co.kr/)

- [농촌주택 표준설계도 안내](https://www.greendaero.go.kr/download/fmlgIhmFAQPDF2.pdf#page=4)

- [진주 토지 거래 목록](https://zip.statnorth.kr/land/%EA%B2%BD%EB%82%A8/%EC%A7%84%EC%A3%BC%EC%8B%9C)

- [오피넷](https://www.opinet.co.kr/user/dopospdrg/dopOsPdrgSelect.do)

## [전기 | 계량기 확인부터 비상전원까지](docs/electricity.md)

- [기본공급약관 제93·94조](https://cyber.kepco.co.kr/ckepco/front/jsp/CY/D/C/CYDCHP00109.jsp?menuCd=FN020402010109)

- [별표 4의 2023년 7월 이후 신청분 단가](https://cyber.kepco.co.kr/ckepco/front/jsp/CY/D/C/CYDCHP00404.jsp)

- [한전 요금표](https://cyber.kepco.co.kr/ckepco/front/jsp/CY/E/E/CYEEHP00101.jsp)

- [기후환경요금](https://cyber.kepco.co.kr/ckepco/front/jsp/CY/D/C/CYDCHP00408.jsp)

- [2026년 4분기 연료비조정단가](https://www.kepco.co.kr/home/media/newsroom/notice/boardView.do?boardMngNo=14&boardNo=2759)

- [기금 부과율](https://law.go.kr/LSW/lumLsLinkPop.do?chrClsCd=010202&lspttninfSeq=118786)

- [제조사 사양 예시](https://www.mi.com/kr/product/xiaomi-power-bank-20000-integrated-cable-2027/)

- [공식몰](https://www.mi.com/kr/store/)

- [PVGIS 5.3 사용설명서 5.2절](https://joint-research-centre.ec.europa.eu/photovoltaic-geographical-information-system-pvgis/using-pvgis-5/pvgis-5-user-manual_en)

- [60Wp · 245Wh](https://re.jrc.ec.europa.eu/api/v5_3/SHScalc?lat=36.35&lon=127.38&peakpower=60&batterysize=245&cutoff=20&consumptionday=140&angle=35&aspect=0&outputformat=json)

- [110Wp · 245Wh](https://re.jrc.ec.europa.eu/api/v5_3/SHScalc?lat=36.35&lon=127.38&peakpower=110&batterysize=245&cutoff=20&consumptionday=140&angle=35&aspect=0&outputformat=json)

- [1kWp · 5kWh](https://re.jrc.ec.europa.eu/api/v5_3/SHScalc?lat=36.35&lon=127.38&peakpower=1000&batterysize=5000&cutoff=20&consumptionday=2000&angle=35&aspect=0&outputformat=json)

- [2kWp · 5kWh](https://re.jrc.ec.europa.eu/api/v5_3/SHScalc?lat=36.35&lon=127.38&peakpower=2000&batterysize=5000&cutoff=20&consumptionday=2000&angle=35&aspect=0&outputformat=json)

- [5.12kWh 배터리 단품 표시가](https://lvyuan.kr/product/list.html?cate_no=57&sort_method=6)

## [난방·온수 | 겨울 고지서 보고 집 고르기](docs/heating.md)

- [한국전력 구간별 요금](https://cyber.kepco.co.kr/ckepco/front/jsp/CY/E/E/CYEEHP00101.jsp)

- [국민안전24 한파](https://www.safekorea.go.kr/safekorea-kor/acts/nacts/action-guide.do?category=coldWave&menuSn=4)

- [기상청 폭염](https://www.weather.go.kr/w/hazard/safety-guide/heatwave.do)

- [경기도 가스보일러 점검](https://www.gg.go.kr/bbs/boardView.do?bIdx=61658337&bcIdx=&bsIdx=838&menuId=1534&page=1)

- [행정안전부 전기난로와 전기장판](https://www.mois.go.kr/frt/bbs/type010/commonSelectBoardArticle.do?bbsId=BBSMSTR_000000000008&nttId=114061)

## [3년 살 곳을 고를 때, 땅값보다 먼저 확인할 것](docs/housing.md)

- [정부24 건축물대장](https://www.gov.kr/mw/AA020InfoCappView.do?CappBizCD=15000000098&tp_seq=01)

- [임대차 체크리스트](https://www.dongnae.go.kr/index.dongnae?menuCd=DOM_000000105007002005)

- [농식품부 설명](https://mafra.go.kr/bbs/home/793/611888/download.do#page=1)

- [농지법 시행규칙 제3조의4](https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1034901795)

- [건축법 시행령 제15조](https://www.law.go.kr/lsLinkCommonInfo.do?lsJoLnkSeq=1033863217)

- [토지이음](https://www.eum.go.kr/)

- [건축법 제44조](https://www.law.go.kr/lsLinkCommonInfo.do?chrClsCd=010202&lsJoLnkSeq=1033471729)

- [하수도법 제34조](https://www.law.go.kr/LSW/lsLinkCommonInfo.do?lsJoLnkSeq=1030251313)

- [건축법 제22조](https://law.go.kr/lsLinkCommonInfo.do?lsJoLnkSeq=1021875777)

- [농촌주택 표준설계도 FAQ 4쪽](https://www.greendaero.go.kr/download/fmlgIhmFAQPDF2.pdf#page=4)

- [한국농어촌공사 안내](https://fpc.ekr.or.kr/info/info.do?index=b)

## [인터넷은 한 달 사용량부터 확인한다](docs/internet.md)

- [KT M모바일 초알뜰 1GB/100분](https://www.ktmmobile.com/rate/rateLayer.do?btnDisplayYn=N&rateAdsvcCd=PL212H918&rateAdsvcGdncSeq=30)

- [해당 행사](https://m.ktmmobile.com/event/eventDetail.do?eventBranch=E&ntcartSeq=934&sbstCtg=E)

- [KT M모바일 모두다 맘껏 실속 7GB+](https://www.ktmmobile.com/rate/rateLayer.do?rateAdsvcCd=PL256N805&rateAdsvcCtgCd=163&rateAdsvcGdncSeq=480)

- [KT 인터넷 슬림](https://product.kt.com/static/prodetail/1505/web/htmlUploadType_20260928140111.html)

## [더 저렴한 집을 찾는 세 가지 방법](docs/lean.md)

- [경북 칠곡군](https://house.manuz.com/경북/칠곡군)

## [두 종류의 월세 자료를 읽는 방법](docs/market.md)

- [국토부 실거래가 공개시스템](https://rt.molit.go.kr/pt/xls/xls.do?mobileAt=v)

- [주택 임대차 계약 신고제 안내](https://rtms.molit.go.kr/main/serviceInfo.do)

- [구미](https://zip.statnorth.kr/house/%EA%B2%BD%EB%B6%81/%EA%B5%AC%EB%AF%B8%EC%8B%9C?deal=wolse)

- [군산](https://zip.statnorth.kr/house/%EC%A0%84%EB%B6%81/%EA%B5%B0%EC%82%B0%EC%8B%9C?deal=wolse)

- [진주](https://zip.statnorth.kr/house/%EA%B2%BD%EB%82%A8/%EC%A7%84%EC%A3%BC%EC%8B%9C?deal=wolse)

## [월세로 살 곳과 귀농 체험을 할 곳을 따로 찾는 법](docs/regions.md)

- [경북 구미시](https://house.manuz.com/경북/구미시)

- [전북 군산시](https://house.manuz.com/전북/군산시)

- [충남 당진시](https://house.manuz.com/충남/당진시)

- [경남 통영시](https://house.manuz.com/경남/통영시)

- [경북 상주시](https://house.manuz.com/경북/상주시)

- [전북 김제시](https://house.manuz.com/전북/김제시)

- [경남 김해시](https://house.manuz.com/경남/김해시)

- [경남 양산시](https://house.manuz.com/경남/양산시)

- [경남 거제시](https://house.manuz.com/경남/거제시)

- [충남 공주시](https://house.manuz.com/충남/공주시)

- [전월세 시세의 기준과 출처](https://house.manuz.com/제주/제주시)

- [국토부 실거래가 공개시스템](https://rt.molit.go.kr/pt/qut/qut.do)

- [공개 대상과 누락 가능성](https://rt.molit.go.kr/pt/info/info.do)

- [경북 의성군](https://www.gb.go.kr/page/13417/12174.do)

- [경북 영덕군](https://www.gb.go.kr/page/13417/12174.do)

- [경북 문경시](https://www.gb.go.kr/page/13417/12174.do)

- [충남 청양군](https://eminwon.cheongyang.go.kr/emwp/gov/mogaha/ntis/web/ofr/action/OfrAction.do?context=NTIS&epcCheck=Y&homepage_pbs_yn=Y&jndinm=OfrNotAncmtEJB&list_gubun=A&method=selectOfrNotAncmt&methodnm=selectOfrNotAncmtRegst&not_ancmt_mgt_no=38018&not_ancmt_se_code=01%2C02%2C03%2C04%2C05%2C06%2C07&subCheck=N)

- [경북 성주군](https://www.gb.go.kr/page/13417/12174.do)

- [경북 고령군](https://www.gb.go.kr/page/13417/12174.do)

- [전북 남원시](https://www.rda.go.kr/board/board.do?boardId=farmlcltinfo&currPage=4&dataNo=100000813268&mode=updateCnt&prgId=day_farmlcltinfoEntry&searchEDate=&searchKey=&searchSDate=&searchVal=)

- [충북 괴산군](https://www.goesan.go.kr/DATA/bbs/190/9D53FB24-BFDD-8854-C22D-439D91BC1238.pdf#page=1)

- [경북 영주시](https://www.gb.go.kr/page/13417/12174.do)

- [경남 밀양시](https://www.miryang.go.kr/agr/eMinwonView.do?idx=58036&mnNo=40200000000&owd=&searchCnd=&searchWrd=)

- [경기 양평군](https://www.yp21.go.kr/www/selectBbsNttView.do?bbsNo=5&key=1123&nttNo=305902)

- [제주 제주시](https://cy-on.kr/lowrent/180/)

- [강원 인제군](https://cy-on.kr/lowrent/530/)

- [전남 강진군](https://cy-on.kr/lowrent/411/)

- [전남 고흥군](https://cy-on.kr/lowrent/366/)

- [경북 청도군](https://www.gb.go.kr/page/13417/12174.do)

- [경북 상주시](https://www.gb.go.kr/page/13417/12174.do)

- [경북 경주시](https://www.gb.go.kr/page/13417/12174.do)

- [경북 김천시](https://www.gb.go.kr/page/13417/12174.do)

- [경북 포항시](https://www.gb.go.kr/page/13417/12174.do)

- [경북 예천군](https://www.gb.go.kr/page/13417/12174.do)

- [도 목록](https://www.gb.go.kr/page/13417/12174.do)

- [신평면 B호 등록 정보](https://cy-on.kr/lowrent/296/)

- [그린대로 시설](https://www.greendaero.go.kr/svc/rfph/edc/house/front/applyStep1.do?pstrrtnHousId=RFHOUSE_189)

- [청약로그ON](https://cy-on.kr/lowrent/246/)

- [양평군 4월 모집 요약](https://cy-on.kr/lowrent/region/gyeonggi/yangpyeong-gun/)

- [남원 수지면 후속 공고 안내](https://cy-on.kr/lowrent/)

- [괴산군 12월 별도 사업](https://www.goesan.go.kr/www/selectBbsNttView.do?bbsNo=190&key=135&nttNo=140983)

- [제주시](https://www.greendaero.go.kr/svc/rfph/edc/house/front/applyStep1.do?pstrrtnHousId=RFHOUSE_482)

- [인제군](https://www.greendaero.go.kr/svc/rfph/edc/house/front/applyStep1.do?pstrrtnHousId=RFHOUSE_00000001950)

- [강진군](https://www.greendaero.go.kr/svc/rfph/edc/house/front/applyStep1.do?pstrrtnHousId=RFHOUSE_00000001201)

- [고흥군](https://www.greendaero.go.kr/svc/rfph/edc/house/front/applyStep1.do?pstrrtnHousId=RFHOUSE_00000000553)

## [차 없이 살아볼 세 동네의 답사 경로](docs/routes.md)

- [정류장 순서](https://bus.koreacharts.com/city-bus/37050/GMB30330.html)

- [구미시 버스정보](https://bis.gumi.go.kr/main/)

- [이마트 동구미점](https://eapp.emart.com/branch/view.do?id=1122&mallGbn=E)

- [인동보건지소](https://www.gumi.go.kr/health/contents.do?mid=0105000000)

- [순천향대 구미병원](https://schmc.ac.kr/gumi/contents.do?key=1074)

- [군산의료원 경유 노선표](https://www.kunmed.or.kr/board/content.php?lnb=8080&pvcode=bus)

- [정류장 순서](https://bus.koreacharts.com/city-bus/35020/GUB25503052.html)

- [군산시 시내버스](https://www.gunsan.go.kr/main/m226)

- [나운주공시장](https://www.gunsan.go.kr/tour/m2160/view/306496)

- [롯데마트 군산점](https://www.gunsan.go.kr/data/m2610/mapView/F03/10)

- [군산의료원](https://www.kunmed.or.kr/board/content.php?lnb=1010&pvcode=map)

- [군산시보건소](https://www.gunsan.go.kr/health/m1551)

- [당진시 시내버스](https://www.dangjin.go.kr/kor/sub05_05_03_01.do)

- [당진시장](https://www.dangjin.go.kr/kor/sub05_02_05_01.do)

- [당진시보건소](https://www.dangjin.go.kr/health/sub01_05_01.do)

- [국토환경성평가지도](https://webgis.neins.go.kr/)

- [홍수위험지도](https://www.floodmap.go.kr/fldara/)

## [안전 | 입주 전 확인표와 비상 행동 카드](docs/safety.md)

- [소방청 주택용 소방시설 안내](https://www.nfa.go.kr/nfa/safetyinfo/residentialfire/residentialfire/)

- [ABC 분말소화기 3.3kg](https://able119.co.kr/product/detail.html?cate_no=1&display_group=2&product_no=2869)

- [광전식 단독경보형 연기감지기](https://www.kif119.co.kr/product/list.html?cate_no=140)

- [일산화탄소 경보기](https://m.ys5000.co.kr/product/list.html?cate_no=58)

- [휴대전화용 보조배터리](https://www.mi.com/kr/store/)

- [제품안전정보센터 리콜 목록](https://www.safetykorea.kr/recall/recallBoard)

- [국민안전24 전기·가스 사고](https://www.safekorea.go.kr/safekorea-kor/acts/nacts/action-guide.do?category=electircGasAccident&menuSn=4)

- [침수](https://www.safekorea.go.kr/safekorea-kor/acts/nacts/action-guide.do?category=inundation&menuSn=4)

- [경기도 가스보일러 안전점검](https://www.gg.go.kr/bbs/boardView.do?bIdx=61658337&bcIdx=&bsIdx=838&menuId=1534&page=1)

- [CDC 일산화탄소 예방 한국어 자료](https://www.cdc.gov/carbon-monoxide/media/pdfs/Flyer_Danger_KO-KR_LR.pdf)

- [전기공사업법 제3조](https://www.law.go.kr/LSW/lsLinkCommonInfo.do?lsJoLnkSeq=1031217557)

- [산업통상부 멀티탭 안전주의보](https://www.motir.go.kr/kor/article/ATCL8764a1224/155118958/view?mno=&pageIndex=27)

- [보조배터리 안전수칙](https://www.motir.go.kr/attach/down/095a2dda9c864e1d90d751f7668a1117/1e44771580d918bc60a3ac5620b302cc/9a9db098b587ee18b321c826f3707a49)

## [월세가 싼 집에서 장을 보러 갈 수 있을까](docs/transportation.md)

- [충북 괴산군](https://www.goesan.go.kr/www/selectBbsNttView.do?bbsNo=213&integrDeptCode=&key=136&nttNo=125610&pageIndex=1&searchCnd=all&searchCtgry=&searchKrwd=)

- [충남 아산시](https://asan.go.kr/main/cms/?no=332)

- [삼천리 26 선데이 1](https://www.samchuly.co.kr/index.php/bicycle/view?code=T002005&no=2201&type=style)

- [삼천리 16 팬텀 어라운드 PAS 전용](https://www.samchuly.co.kr/index.php/bicycle/view?no=2378)

- [나인봇 E25](https://www.evshop.co.kr/goods/goods_view.php?goodsNo=2071)

- [KR모터스 이루션](https://www.krmotors.com/board/sub.php?it_id=1558684965&menu=20&sub=sub_10)

- [기아 모닝 트렌디 1.0](https://www.kia.com/kr/vehicles/morning/price/)

- [오피넷](https://www.opinet.co.kr/)

- [생활법령의 전기자전거 기준](https://www.easylaw.go.kr/CSP/csp1/lifeLawDetail/getLifeLawDetail.do?csmfldClsfSeq=11&csmfldSeq=719)

- [개인형 이동장치의 분류](https://www.easylaw.go.kr/CSP/csp1/lifeLawDetail/getLifeLawDetail.do?csmfldSeq=1506)

- [킥보드는 1명만](https://www.easylaw.go.kr/CSP/csp1/lifeLawDetail/getLifeLawDetail.do?csmfldSeq=1506&itrfldNo=2&itritmNo=1&itrrlNo=1)

- [차량의 최고정격출력과 면허 범위](https://www.easylaw.go.kr/CSA/template/hwp/csm/1506/1-1-1-4/parsed/content.view.html?v=20261124)

- [사용신고·보험·번호판](https://www.dobong.go.kr/wdb_dev/MINWON/view.asp?idx=39)

- [강원소방본부](https://gfsa.gwd.go.kr/fire/partici/partici_press/coverage?articleSeq=11126012)

- [한국소비자원](https://www.isafe.go.kr/DATA/bbs/86/20240927023011222.pdf#page=3)

## [물을 받는 곳과 내보내는 곳](docs/water.md)

- [충남 예산군 2026년 요율표](https://www.yesan.go.kr/kor/sub06_10_14_01.do)

- [충남 아산시 급수공사비](https://www.asan.go.kr/sudo/info/price.do)

- [지하수 허가·신고와 검사 기준](https://www.sd.go.kr/main/contents.do?key=1685)

- [하수도법 제34조](https://www.law.go.kr/법령/하수도법/제34조)

- [미국 CDC 비상수 안내](https://www.cdc.gov/water-emergency/about/how-to-create-and-store-an-emergency-water-supply.html)

- [빗물](https://www.cdc.gov/drinking-water/about/collecting-rainwater-and-your-health-an-overview.html)

- [연료·유해화학물질 오염](https://www.cdc.gov/water-emergency/about/index.html)

- [파주시 동파 예방 안내](https://www.paju.go.kr/user/board/BD_board.view.do?bbsCd=2001&q_ctgCd=&q_parentCtgCd=&seq=20231120142931332)
