const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)],modal=$('dialog'),covers={}
const projects=[['god','GODIVA Mochi','모찌 초콜릿의 질감과 단면을 크게 담은 제품 랜딩 시안입니다. 카카오색 배경 위에 흰 글씨로 맛과 식감을 짚었습니다.'],['five','Five Guys','버거를 직접 조립해 보는 반응형 페이지입니다. 버거를 고른 뒤 토핑과 소스를 바꾸며 화면 변화를 확인할 수 있습니다.'],['bib','bibigo','왕교자 제품 랜딩 시안입니다. “오늘 저녁, 뭘 먹지?”라는 질문과 빈 접시로 시작해 저녁 메뉴를 고민하는 상황을 보여줍니다.']]
projects.push(['dy','Dyson','청소기 헤드가 비추는 먼지를 첫 화면에 담고, 흡입력과 청소 성능을 제품 사진으로 설명합니다.'],['meta','Meta AI Glass','안경을 쓴 사람의 시점으로 촬영과 오디오 등 네 가지 기능이 쓰이는 순간을 보여줍니다.'])
const sites=['GODIVA','FIVE-GUYS-','BIBIGO','dyson','meta-ai-glass'].map(n=>'https://tpwls4470.github.io/'+n+'/'+(n==='FIVE-GUYS-'?'?v=2fe4726':''))
const legacy=[['b5','한정선 · 찰떡궁합'],['b4','니베아 맨 · 립케어'],['b7','팀홀튼 · 크리스마스'],['b2','남성 스킨케어 · 할인 배너'],['b10','아디다스 · 데일리룩'],['b0','라운드랩 · 자작나무'],['b8','필립스 · 전기면도기'],['b1','코카콜라 · 겨울'],['b6','나랑드사이다 · 윈터 페스타'],['b3','저스트보니 · 겨울 세일'],['b9','저스트보니 · 기모 청팬츠']]
const pieces=[[0,'보난자 커피'],[1,'젤라또'],[4,'세럼'],[5,'세탁'],[6,'클렌징폼'],[3,'아이디얼'],[19,'하루견과'],[2,'코카콜라'],[7,'립밤'],[9,'자작나무'],[11,'아디다스'],[13,'저스트보니 02'],[15,'저스트보니 01'],[17,'남성 화장품']].map(([i,t])=>['prints/b'+i+'.jpg',t]).concat(legacy.filter(([k])=>['b5','b7','b8','b6','b1'].includes(k)))
const detailNames=['교촌 · 치킨','나랑드사이다 · 제로 칼로리','TENDER · 닭가슴살','로지텍 · LIFT 버티컬 마우스','메타 글래스 · AI 안경','스탠리 · 텀블러','카스 · 첫 모금']

const labels=['전체','배너','상세페이지','카드뉴스']
function hydrate(){all('img[data-k]').forEach(el=>{if(!el.hasAttribute('src')&&covers[el.dataset.k])el.src=covers[el.dataset.k]})}
let full,request=0
async function resources(){
 const r=await fetch('media.html');if(!r.ok)throw Error()
 const raw=await r.text(),a='const files=',b=',example=URL.createObjectURL(new Blob([',c='],{type:"text/html"}',mid=raw.indexOf(b)
 const files=JSON.parse(raw.slice(raw.indexOf(a)+a.length,mid))
 const page=JSON.parse(raw.slice(mid+b.length,raw.indexOf(c,mid)))
 files.demo=URL.createObjectURL(new Blob([page],{type:'text/html'}))
 return files
}
async function openArt(k,t,page=0){
 const id=++request
 $('#title').textContent=t;$('#media').textContent='작품을 불러오고 있습니다…';$('#pager').replaceChildren()
 if(!modal.open)modal.showModal();modal.scrollTop=0
 try{
 if(k.startsWith('prints/')||/^d[0-6]$/.test(k)||['b2','b6'].includes(k)){
 const im=new Image();im.alt=t;im.className=k.startsWith('d')?'long':'';im.src=k.startsWith('prints/')?k:k.startsWith('d')?'art/'+k+'.webp':artPath(k);await im.decode();if(id===request)$('#media').replaceChildren(im);return
 }
 const files=await(full??=resources());if(id!==request)return
 const el=document.createElement(k==='reel'?'video':k==='five'?'iframe':'img')
 el.title=t;el.alt=t
 if(k==='reel'){el.controls=true;el.autoplay=!calm;el.playsInline=true}
 if(['god','soda','bib'].includes(k))el.className='long'
 el.src=files[k==='five'?'demo':k];$('#media').replaceChildren(el)

 }catch{full=null;$('#media').innerHTML='<button onclick="modal.close()">연결을 확인한 후 다시 열어주세요</button>'}
}

modal.onclose=()=>{request++;$('#media').replaceChildren()}
document.addEventListener('keydown',e=>{if(modal.open&&$('#pager').children.length&&['ArrowLeft','ArrowRight'].includes(e.key))$('#pager').children[+(e.key==='ArrowRight')].click()})
let calm=matchMedia('(prefers-reduced-motion: reduce)').matches,selected=-1,manual=0
const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');if(!e.target.matches('.stat'))e.target.classList.add('appear');reveal.unobserve(e.target)}}),{threshold:.06})
all('.stat,.about h2,.archive h2,.metrics h2,.entry').forEach(x=>reveal.observe(x))
const studies=[
['서울와인','웹 리디자인 · 납품 완료',"선물할 와인을 용도와 예산으로 쉽게 찾도록","3인 팀 프로젝트 · 팀장 · UX/UI 기획 · 프런트엔드","3주","고객 웹 리디자인 납품 완료",'https://tpwls4470.github.io/wine/','사이트 보기',
"기존 홈의 낮은 가독성, 큰 팝업, 정리되지 않은 상품 누끼와 복잡한 메뉴를 발견했습니다. PDF 분석에서 9개 상위 메뉴와 188개 중복 분류 상품을 확인해 구매 목적 중심으로 정보 구조를 재설계할 필요가 있다고 판단했습니다.",
"목적별 · 가격대별 탐색을 마련하고 와인 · 프리미엄 와인 · 양주 · 베스트 와인 섹션을 나눴습니다. 히어로 배너와 상품 누끼를 정돈해 상품을 보기 쉽게 개선했습니다.",
"홈 → 목적 · 예산 선택 → 상품 비교 → 상세 → 장바구니",
"‘레드와인 + 프랑스’ 등 종류 · 국가 동시 선택 필터 및 상품 비교 기능 구현",
"B2B 전체 흐름은 기획안까지만 제안, 실제 웹사이트는 메인 · 상품 탐색 중심으로 구현 및 납품",
"고객사 피드백에 맞춰 메뉴와 디자인을 조율해 시안 확정부터 납품까지 완료",
[['종류 · 가격을 한꺼번에 비교','용도부터 선택하고 예산으로 좁히기','종류 / 국가 / 가격 / 상품 목록','기업 선물 / 예산 선택 / 추천 상품'],['국가 선택 후 종류를 다시 확인','앞서 고른 종류를 유지하며 탐색','와인 / 프랑스 / 종류 재확인','와인 + 프랑스 / 가격순 / 상세']]],
['예술인경력정보시스템','웹 리디자인 · 팀 프로젝트',"예술인이 필요한 업무를 한눈에 찾도록","3인 팀 프로젝트 · 팀장 · UX/UI 재설계 및 반응형 구현","2주","2개 시안 제안 · 기관 기존 사업 진행 중으로 미채택",'https://tpwls4470.github.io/teamproject/','팀 시안 보기',
"직접 지원금을 신청하면서 한 화면에 많은 정보가 밀집해 신청과 경력 등록 경로를 찾기 어렵다고 느꼈습니다. 이 경험을 팀에 제안해 리디자인을 시작했습니다.",
"스크롤이 있는 홈으로 섹션을 분리하고 신청 · 내역 조회 · 확인서 출력의 우선순위를 높였습니다. 예술인 사진과 “당신의 작업은 경력으로 남습니다”라는 문구를 히어로에 배치했습니다.",
"업무 선택 → 신청 유형 → 신청 정보 → 증빙 자료 → 확인",
"분야별 안내 · FAQ 검색 구현, 실제 신청 · 발급은 공식 사이트 영역으로 구분 안내",
"예술적 이미지를 활용한 시안과 공공기관에 어울리는 깔끔한 시안 두 가지를 준비했습니다. 팀장으로서 직접 전화로 전달 의사를 밝혔으나 기관은 이미 디자인 사업 진행 중이라고 답했습니다.",
"공공 사이트는 꾸미기보다 급히 찾는 신청 · 조회 버튼을 맨 앞에 두는 게 핵심임을 확인",
[['안내에서 필요한 업무 찾기','목적에 맞는 업무로 바로 진입','제도 안내 / 분야별 기준 / 신청 경로','신청 / 내역 조회 / 확인서 출력'],['작은 화면에서 긴 안내 탐색','접이식 메뉴와 분류별 답변','상단 링크 / 긴 안내문 / 질문 목록','메뉴 / FAQ 검색 / 답변 펼치기']]],
['성수팝','모바일 웹앱 · 프로토타입','성수 팝업, 기다림 없이 손안에서 만나다','1인 프로젝트 · 서비스 기획 · UX/UI · 웹 프로토타입','2주','웹 프로토타입 공개 · 실제 판매 · 쿠폰 연동 전','https://seongsu-pop.vercel.app/','성수팝 체험',
'성수를 찾는 외국인과 국내 방문객은 뷰티 · 패션 팝업에 관심이 많지만 예약과 긴 웨이팅 때문에 관람, 체험, 구매 기회를 놓치기도 합니다. 팝업 한정 상품과 브랜드 이야기를 온라인에서도 접할 수 있도록 기획했습니다.',
'브랜드 사진 큐브를 돌려 제품을 발견하고, 브랜드별 이벤트 안내와 미니 체험으로 이어집니다. 큐브 주변을 날아다니는 성수팝 캐릭터를 클릭해 할인쿠폰을 받는 리워드는 체류와 재방문을 위한 기획 요소입니다.',
'인트로 → 로그인 화면 → 홈 큐브 → 브랜드 이벤트 · 체험 → 상품 상세 → 장바구니 · 구매',
'한 · 영 언어 전환과 체험 스탬프, 상품 탐색 및 장바구니 흐름을 구현했습니다. 실제 로그인 · 결제 · 배송과 실사용 할인쿠폰 연동은 아직 남아 있습니다.',
'오프라인 전체를 옮기기보다, 브랜드별 핵심 이벤트만 가벼운 모바일 체험으로 압축',
'성수 골목 사진에 반투명 카드와 딥 그린 · 라임 포인트를 얹어 현장감과 가독성 확보'],
['서브체크','모바일 웹앱 · 개인 테스트','구독료와 AI 잔여량을 한눈에','1인 프로젝트 · 서비스 기획 · UX/UI · 웹앱 구현','1주','일부 서비스 수집 · 동기화 테스트 확인 · 확장 중','https://github.com/tpwls4470/subcheck','구현 기록',
'AI와 OTT 등 월 · 연간 구독이 늘면서 해지 시점을 놓쳐 원치 않는 갱신이 발생합니다. AI마다 다른 크레딧과 시간 · 주간 한도를 별도로 확인해야 하는 불편도 있었습니다.',
'홈에서 구독 서비스, 플랜, 금액, 결제 · 해지 시점과 잔여량을 확인합니다. 서비스 등록과 새로고침을 제공하고 상세에서는 사용량, 확인 시점과 한도 초기화 정보를 보여주고 월별 사용 패턴을 확인하는 흐름으로 설계했습니다.',
'홈 대시보드 → 서비스 등록 → 연결 · 새로고침 → 상세 사용량 · 구독 관리',
'공식 API와 사용자가 동의한 Chrome 확장을 통해 일부 서비스를 수집합니다. ChatGPT Codex · Work 공유 한도와 Kling 크레딧 조회 및 계정 동기화 테스트를 확인했습니다. 모든 AI 서비스에 대한 통합 연동은 진행 중입니다.',
'서비스마다 수집 방식과 한도가 달라 값과 확인 시점을 함께 표시하고 미확인 값은 비워 둡니다. 확장 설치 부담을 낮추고 다른 서비스 연결 및 장기 안정성을 검증하는 것이 남은 과제입니다.',
'기본 스카이 블루 · 화이트 카드와 딥 블루 핵심 지표를 사용했습니다. 게이지, 비용 카드와 여백으로 복잡한 숫자를 분리하고, 라벤더 · 피치 테마 선택으로 개인화할 수 있도록 설계했습니다.'],
['심해 해루질','3D 게임 · PC 웹',"바닷속을 탐험하고 해양 생물을 직접 채집하는 1인칭 3D 웹 게임입니다.","1인 프로젝트 · 게임 기획 · AI 기반 3D 구현 · 조작 UX","3일","PC 웹 공개",'https://oceangame-seven.vercel.app/','게임 시작',
"해루질 영상을 좋아하지만 직접 바다에서 채집하기 어려워 간접 체험을 기획했습니다. 바닷속 빛과 생물의 자연스러운 모습 · 움직임, 수중 소리 구현이 어려웠습니다.",
"물소리를 들으며 심해를 탐험하고 집게 · 채집망 · 작살로 생물을 채집합니다. 도구별 조작과 생물의 움직임을 구분했습니다.",
"탐험 → 생물 발견 → 도구 선택 → 채집 → 장비 강화",
"Three.js로 수중 장면과 생물 움직임을 구현했습니다. 물고기는 시야 밖에서 재배치하도록 조정했습니다.",
"수중 게임과 생물 레퍼런스를 반복 조사해 조명 · 헤엄 · 공격 움직임 · 포획 동작과 소리의 AI 지시를 구체화했습니다.",
"집게 수납 시간은 약 1.94초에서 0.97초로 개선했습니다. 화면뿐 아니라 소리와 조작의 일관성이 실제 체험감을 좌우한다는 것을 배웠습니다."],
['스트레스룸','SMASH ROOM · 3D 웹 게임',"집 · 사무실 등에서 물건을 잡고 던지며 파손을 체험하는 3D 웹 게임입니다.","1인 프로젝트 · 게임 기획 · AI 기반 3D 구현 · 공간 · 사운드 연출","3일","웹 게임 공개",'','',
"오프라인 스트레스 해소 공간을 보고 안전한 가상 공간에서 물건을 부수는 재미를 구현하고자 했습니다. 잡기 · 던지기 · 충돌하는 물체의 상호작용이 어려웠습니다.",
"집, 사무실, 폐허, 창고에서 물건을 잡고 던지거나 내려칩니다. 도미노 문양과 다양한 가상 도구로 플레이 선택지를 더했습니다.",
"장소 선택 → 물건 잡기 → 투척 · 타격 → 충돌 · 파손",
"물체 충돌과 내구도를 바탕으로 파편과 재질별 효과음을 연결하고 공간별 발소리를 다르게 구현했습니다.",
"실제 물체의 움직임과 게임 예시를 조사해 AI 프롬프트를 반복 수정했습니다. 잡기 · 투척 · 충돌의 물리 상호작용과 다양한 도구를 점진적으로 개선했습니다.",
"가상 공간의 손맛은 물체 간 상호작용과 소리의 타이밍에서 만들어진다는 점을 확인했습니다."],
['타이어 파이트','1 대 1 대전 · 웹 게임',"한 타이어에 한 발을 넣고 펀치와 회피로 겨루는 1대1 복싱 게임입니다.","1인 프로젝트 · 대전 규칙 · AI 기반 3D 선수 구현 · 조작 설계","3일","웹 게임 공개",'preview/tire-latest/index.html','게임 시작',
"블랙컴뱃의 타이어 난타전을 보고 액션 강사 경험을 살려 가상 경기로 기획했습니다. 인간형 3D 모델의 관절 움직임, 타격 접촉과 회피 판정이 어려웠습니다.",
"한 발을 타이어에 넣고 빠지면 실격되는 규칙으로 가까운 거리에서 공방을 이어갑니다. 관중과 경기장 연출로 몰입감을 높였습니다.",
"선수 등장 → 발 고정 → 근접 공방 → 타격 · 회피 → 승패",
"선수가 상대를 바라보고 주먹과 신체의 접촉을 타격으로 판정하도록 구현했습니다. 조작은 키보드로 하며 레벨에 따라 기술을 단계적으로 사용할 수 있도록 설계했습니다.",
"관절을 분리한 모델링을 통해 자세와 움직임을 조정하고 타점 · 접촉 · 회피 판정을 반복 검증했습니다.",
"실제 경기장처럼 연출하고 타격과 회피의 단계적 해금으로 복잡한 조작을 쉽게 익히도록 했습니다."]]
const artPath=k=>'folio/'+k+'.webp'
const series=[['쿠팡 숨은 꿀템',[12,18,14,10,2]],['진짜 초콜릿 고르기',[26,8,6,20]],['일본 여행 전 꿀팁',[16]],['겨울 안국 데이트 코스',[22]],['크리스마스 데이트 코스',[24]],['겨울 국내 여행지',[28]],['모두의 AI 사용법',[30]],['터치스크린 맥북 활용법',[34]]]
function showNews(n,i=0){
 request++
 const [title,list]=series[n],im=new Image()
 $('#title').textContent=title
 im.alt=title+' '+(i+1)+'장';im.src=artPath('news'+list[i])
 $('#media').replaceChildren(im);$('#pager').replaceChildren()
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
 if(list.length<2)return
 const move=d=>showNews(n,(i+d+list.length)%list.length)
 $('#pager').innerHTML='<button>이전</button>　'+(i+1)+' / '+list.length+'　<button>다음</button>'
 all('#pager button').forEach((b,j)=>b.onclick=()=>move(j?1:-1))
 let x;im.ontouchstart=e=>x=e.touches[0].clientX;im.ontouchend=e=>{let dx=x-e.changedTouches[0].clientX;if(Math.abs(dx)>45)move(Math.sign(dx))}
}
function frame(i,mob){
 const w=mob?390:1440,h=mob?830:920
 return '<div class="device '+(mob?'phone':'')+'"><iframe tabindex="-1" loading="lazy" title="'+studies[i][0]+' 구현 화면" width="'+w+'" height="'+h+'" src="'+studies[i][6]+'"></iframe></div>'
}
const inkIcons={
 people:'M8 15a4 4 0 1 0 0-8a4 4 0 0 0 0 8M2 25v-2q0-6 6-6t6 6v2M23 15a4 4 0 1 0 0-8a4 4 0 0 0 0 8M17 25v-2q0-6 6-6t6 6v2',
 globe:'M16 3a13 13 0 1 0 0 26a13 13 0 1 0 0-26M3 16h26M16 3q-13 13 0 26q13-13 0-26',
 clock:'M16 3a13 13 0 1 0 .1 0M16 8v9l6 3',
 cube:'M16 2L29 9v15l-13 7L3 24V9zM3 9l13 8 13-8M16 17v14M9 5l13 8M9 13v14M22 13v15',
 shop:'M4 13h24l2-7H2zM5 13v15h22V13M12 28V18h8v10M10 6l-1 7m13-7 1 7',
 gift:'M3 13h26v7H3zM6 20v10h20V20M16 13v17M16 13Q5 12 7 5q2-5 9 8M16 13q11-1 9-8q-2-5-9 8',
 refresh:'M27 12A12 12 0 0 0 5 8l-2 5M3 6v7h7M5 20A12 12 0 0 0 27 24l2-5M29 26v-7h-7',
 spark:'M16 1l3 11 11 4-11 4-3 11-3-11L2 16l11-4zM25 3v6M22 6h6',
 ticket:'M3 9h26v5q-7 2 0 5v5H3v-5q7-2 0-5zM19 9v15M14 14l-5 5M9 14h.3m4.7 5h.3',
 phone:'M10 2h12q4 0 4 4v20q0 4-4 4H10q-4 0-4-4V6q0-4 4-4M12 6h8M14 26h4',
 login:'M18 3h11v26H18M2 16h17M13 9l7 7-7 7',
 cart:'M2 4h4l4 17h16l4-13H7M12 25a2.5 2.5 0 1 0 .1 0M25 25a2.5 2.5 0 1 0 .1 0',
 card:'M3 6h26v21H3zM3 12h26M8 21h8M23 18h2',
 gauge:'M3 25a13 13 0 1 1 26 0M4 25h24M16 21l7-10M16 21a2 2 0 1 0 .1 0M8 13l3 3M16 6v4',
 plus:'M16 3a13 13 0 1 0 .1 0M16 9v14M9 16h14',
 plug:'M11 3v8M21 3v8M8 11h16v6q0 7-8 7t-8-7zM16 24v6',
 chart:'M3 3v26h26M8 24v-7h5v7M17 24V11h5v13M26 24V5',
 heart:'M16 28L4 16Q-3 6 8 4q5-1 8 6 3-7 8-6 11 2 4 12z',
 film:'M2 6h28v22H2zM8 2v7M24 2v7M13 13l8 5-8 5z',
 face:'M16 3a13 13 0 1 0 0 26a13 13 0 1 0 0-26M10 12v1M22 12v1M10 20q6 7 12 0M6 18h2M24 18h2',
 calendar:'M3 6h26v23H3zM3 12h26M9 2v8M23 2v8M8 18h4m5 0h5M8 24h4m5 0h5',
 menu:'M4 5h24v22H4zM4 11h24M9 16h14M9 22h9',
 image:'M3 4h26v24H3zM5 24l8-10 6 7 4-5 5 8M23 9a3 3 0 1 0 .1 0',
 wine:'M11 2h10v4h-3v8q5 2 5 7v9H9v-9q0-5 5-7V6h-3zM10 20h12M10 26h12',
 note:'M5 2h16l6 6v22H5zM21 2v7h6M9 14h14M9 19h14M9 24h10',
 check:'M16 3a13 13 0 1 0 .1 0M8 16l5 5 11-12',
 fish:'M4 16q12-15 23 0Q16 31 4 16l-3-7v14zM21 14h1',
 wave:'M2 10q5-7 10 0t10 0t10 0M2 18q5-7 10 0t10 0t10 0M2 26q5-7 10 0t10 0t10 0',
 sound:'M3 12h6l8-7v22l-8-7H3zM22 10q7 6 0 12M26 5q12 11 0 22',
 box:'M4 8l12-6 12 6v17l-12 6-12-6zM4 8l12 6 12-6M16 14v17',
 person:'M16 3a5 5 0 1 0 .1 0M16 13v9M5 18l11-5 11 5M16 22l-7 8M16 22l7 8',
 glove:'M6 17V9q0-3 3-2l3 6V5q1-4 4 0v7l3-7q2-2 4 1l-1 8q6-6 7 0l-6 10v5H11v-6z',
 levels:'M3 28h7v-8h7v-8h7V4h5M26 1l3 3-3 4',
 arrow:'M3 16q13-2 26 0M21 8l8 8-8 8',
 hook:'M12 2h8M16 2v4M24 7l3-3M16 7a11 11 0 1 0 .1 0M16 11v7l5 3',
 family:'M10 12a4 4 0 1 0 0-8a4 4 0 0 0 0 8M23 12a4 4 0 1 0 0-8a4 4 0 0 0 0 8M3 25v-3a7 7 0 0 1 11-6M29 25v-3a7 7 0 0 0-11-6M16 23a3 3 0 1 0 0-6a3 3 0 0 0 0 6M10 30a6 6 0 0 1 12 0',
 twist:'M3 7h7q4 0 6 5l3 8q2 5 6 5h4M23 19l6 6-6 6M3 25h7q4 0 6-5l3-8q2-5 6-5h4M23 1l6 6-6 6',
 iterate:'M4 25V9M4 25h24M8 21l7-8 6 4 7-10M21 7h7v7'
}
function inkIcon(key){return '<svg class="inkIcon" viewBox="0 0 32 32" aria-hidden="true"><path d="'+inkIcons[key]+'"/><path class="inkEcho" transform="translate(.6 -.4)" d="'+inkIcons[key]+'"/></svg>'}
const appNotes=[
 {target:[['globe','외국인','한국 뷰티 · 패션을 찾는 고객'],['people','국내 고객','성수 방문이 어려운 고객']],pain:[['clock','긴 웨이팅과 예약 실패'],['shop','한정 굿즈 · 체험 놓침']],intent:'성수에 못 가도 모바일로 팝업 체험부터 상품 구매까지 연결',
  fixes:[['calendar','행사 정보 조사 · 갱신 부담','refresh','2주 단위 큐레이션','운영 계획',false],['shop','현장 체험을 그대로 재현하기 어려움','cube','브랜드별 이벤트 · 미니 체험','체험형 콘텐츠 구현'],['spark','앱에 머물고 다시 방문할 이유 부족','ticket','캐릭터 찾기 · 쿠폰 리워드','리워드 기획',false],['globe','외국인 이용자의 언어 장벽','globe','한 · 영 언어 전환','외국인 접근성 개선']],
  steps:[['phone','인트로'],['login','로그인 화면'],['cube','브랜드 큐브'],['shop','이벤트 · 체험'],['gift','상품 상세'],['cart','장바구니 · 구매']],
  concept:['성수 골목 배경','딥 그린 · 라임','반투명 글래스'],colors:['#193b2e','#d0f177','#eef2df'],fixNote:'',state:'한 · 영 전환 · 큐브 · 체험 · 장바구니 구현 / 실제 로그인 · 결제 · 쿠폰 연동 전'},
 {target:[['card','OTT · 쇼핑 구독자','월 · 연간 구독'],['gauge','AI 다중 구독자','크레딧 · 시간 · 주간 한도']],pain:[['clock','결제일 놓침'],['gauge','AI 툴마다 남은 크레딧 개별 확인']],intent:'이번 달 총 구독료와 AI별 남은 사용량을 한 화면에서 바로 확인',
  fixes:[['card','원치 않는 구독 갱신','calendar','결제일 · 구독료 관리','푸시 알림 테스트 확인'],['gauge','서비스별 다른 AI 사용량','chart','잔여량 · 확인 시점 통합','일부 서비스 조회 확인'],['plug','API · Chrome 확장 연결 부담','refresh','동의 기반 연결 · 새로고침','다른 서비스 연동 진행 중',false],['gauge','일부 AI 사용량 조회 불가','check','추측 없이 빈칸 처리','미확인 사용량 구분']],
  steps:[['phone','홈 대시보드'],['plus','서비스 등록'],['plug','연결 · 새로고침'],['gauge','사용량 상세'],['chart','구독료 · 결제일'],['calendar','구독 관리']],
  concept:['스카이 블루 · 화이트','딥 블루','잔량 게이지 · 비용 카드'],colors:['#326aaf','#b8dbff','#f6faff'],fixNote:'',state:'ChatGPT · Kling 등 일부 AI 사용량 조회 테스트 완료 (나머지 연동 중)'},
 {target:[['gift','개인 구매 고객','선물 · 모임 · 데일리'],['people','기업 · 행사 담당자','예산과 수량에 맞는 상품']],pain:[['menu','복잡한 메뉴 · 낮은 가독성'],['image','화면을 가리는 큰 팝업 · 지저분하게 잘린 상품 사진']],intent:'와인 지식이 없어도 ‘선물용 · 5만 원대’처럼 용도와 예산만으로 간편 탐색',
  fixes:[['menu','복잡한 메뉴 · 정보 밀집','menu','목적 중심 메뉴 · 홈 섹션','정보 구조 개편'],['image','화면을 가리는 큰 팝업 · 지저분하게 잘린 상품 사진','image','팝업 크기 · 배너 · 누끼 정돈','시각적 가독성 개선'],['wine','상품 선택 기준 부족','gift','목적 · 가격별 탐색','와인 · 프리미엄 · 양주 · 베스트 분리']],
  steps:[['shop','홈 · 히어로'],['gift','구매 목적'],['card','가격대'],['wine','상품 비교'],['note','상세 정보'],['cart','장바구니']],
  concept:['버건디 · 아이보리','정돈된 상품 누끼','목적별 카테고리'],colors:['#752b42','#dfcbb8','#f7f3ed'],
  fixNote:'제안서 분석: 기존 9개 상위 메뉴 → 구매 목적 중심 5개 메뉴 제안.',
  proposal:['와인','위스키','코냑','샴페인','기타 주류','선물세트','할인','올리브오일','대량 구매'],
  proposed:['와인','양주','선물 · 행사','프리미엄','B2B · 대량구매'],
  delivery:[['note','문제 분석'],['image','시안 전달'],['check','고객사 확정'],['check','웹 납품']],
  state:'고객사 시안 확정 → 반응형 웹 납품 완료'},
 {target:[['person','첫 신청 예술인','지원금 · 활동 증명'],['note','등록 예술인','경력 조회 · 증명서 발급']],pain:[['menu','홈 화면에 모든 정보 밀집'],['clock','등록 · 신청 경로 찾기 어려움']],intent:'직접 지원금을 신청하며 느낀 불편 반영, 신청 · 조회 · 출력 버튼을 첫 화면 전면에 배치',
  fixes:[['menu','스크롤 없는 정보 밀집 홈','menu','스크롤 · 업무별 섹션','정보 우선순위 분리'],['note','신청 · 조회 · 출력 경로 혼재','check','핵심 업무 바로가기','목적에 맞게 진입'],['image','서비스 목적 전달 부족','image','예술인 사진 · 히어로 문구','당신의 작업은 경력으로 남습니다']],
  steps:[['phone','홈 · 히어로'],['note','업무 선택'],['check','신청 유형'],['person','신청 정보'],['image','증빙 자료'],['check','확인']],
  concept:['예술적 시안','공공기관형 시안','명확한 정보 위계'],colors:['#405c80','#e6c66d','#f7f5f0'],
  delivery:[['people','팀에 제안'],['image','시안 2종'],['phone','기관 연락'],['note','결과 확인']],
  fixNote:'팀장이 기관에 직접 연락했으며, 이미 디자인 사업이 진행 중이라는 답변을 받았습니다.',
  state:'기관 제안 미채택 · 실제 사용자 관점의 기획과 직접 제안을 경험'}

]
function diagramCard(item){return '<div class="diagramCard">'+inkIcon(item[0])+'<div class="diagramCopy"><b>'+item[1]+'</b>'+(item[2]?'<small>'+item[2]+'</small>':'')+'</div></div>'}
function diagramFlow(steps,cls=''){return '<div class="diagramFlow '+cls+'">'+steps.map((s,k)=>'<div class="flowStep"><small>'+String(k+1).padStart(2,'0')+'</small>'+inkIcon(s[0])+'<b>'+s[1]+'</b></div>').join('')+'</div>'}
function fixDiagram(fixes){
 return '<div class="fixHead"><span>문제 발견</span><span></span><span>설계 · 개선</span></div><div class="fixList">'+fixes.map(([a,b,c,e,f,done=true])=>'<div class="fixRow '+(done?'resolved':'pending')+'"><div>'+inkIcon(a)+'<span class="fixCopy"><b>'+b+'</b></span></div>'+inkIcon('arrow')+'<div>'+inkIcon(c)+'<span class="fixCopy"><b>'+e+'</b>'+(f?'<small>'+f+'</small>':'')+'</span></div></div>').join('')+'</div>'
}
function processLine(steps){return '<div class="processLine">'+steps.map(([icon,label])=>'<span>'+inkIcon(icon)+'<b>'+label+'</b></span>').join('')+'</div>'}
function menuProposal(n){
 return '<div class="menuProposal"><div><small>기존 메뉴</small><strong>9개</strong><div>'+n.proposal.map(v=>'<span>'+v+'</span>').join('')+'</div></div>'+inkIcon('arrow')+'<div><small>PDF 개편 제안</small><strong>5개</strong><div>'+n.proposed.map(v=>'<span>'+v+'</span>').join('')+'</div></div></div>'
}
const gameRevisions=[
 {title:'바닷속을 직접 탐험하고 채집하는 재미',intent:'바다에 못 가도 PC에서 물소리와 함께 심해 생물을 직접 잡는 체험 구현',fixes:[['wave','수중 빛 · 질감 표현','image','수중 레퍼런스 · 3D 연출',''],['fish','생물 외형 · 헤엄 · 공격','fish','생물 동작 · 포획 개선',''],['sound','수중 체험감 부족','sound','물소리 · 도구별 효과음','']],loop:'탐험 → 발견 → 집게 · 채집망 · 작살 → 채집'},
 {title:'가상 공간에서 느끼는 파괴의 손맛',intent:'집 · 사무실 · 창고 속 물건을 던져 부수거나 도미노를 쓰러뜨리며 스트레스 해소',fixes:[['box','잡기 · 던지기 · 내려치기','glove','물리 조작 반복 개선',''],['box','물체 간 충돌 표현','spark','파편 · 재질별 타격음',''],['refresh','단조로운 반복 플레이','cube','도미노 · 다양한 도구','']],loop:'장소 선택 → 잡기 → 투척 · 타격 → 파손'},
 {title:'한 발을 고정한 채 펼치는 근접 공방',intent:'블랙컴뱃의 타이어 난타전과 액션 강사 경험을 바탕으로, 가까운 거리에서 쉼 없이 겨루는 게임을 기획.',fixes:[['person','인간형 3D 동작 구현','person','관절 분리 · 자연스러운 포즈',''],['glove','타격 접촉 · 회피 판정','check','타점과 접촉 판정 개선',''],['levels','복잡한 키보드 조작','levels','레벨별 기술 해금','']],loop:'발 고정 → 펀치 · 회피 → 타격 판정 → 승패'}]
const storyPanels=[
'<small>01　기획의도 · 타깃 · 캐릭터</small><h3>순수한 말, 가족이 웃는 순간</h3><div class="storyTargets">'+[['heart','50–60대 이상 여성','손주를 떠올리는 귀여움'],['people','육아 경험이 있는 부모','우리 집 이야기 같은 공감']].map(diagramCard).join('')+'</div><div class="storyTraits"><span>통통한 볼살</span><span>또렷하고 짜랑한 목소리</span><span>아빠와의 티격태격</span></div><p class="storyCaption">아이의 순수한 말과 가족 사이의 작은 갈등에서 유머와 애정을 끌어내는 AI 캐릭터 콘텐츠를 기획했습니다.</p>',
'<small>02　문제 발견 · 콘텐츠 개선</small><h3>공감이 조회수로 이어지는 과정</h3><div class="storyProblems"><span>AI 제작 비용</span><span>초반 낮은 조회수</span><span>바이럴 공식 불확실</span></div><div class="storyFilm"><div>'+inkIcon('hook')+'<b>첫 3초 훅</b><small>상황 바로 전달</small></div><i>→</i><div>'+inkIcon('family')+'<b>가족 공감</b><small>육아 · 일상 에피소드</small></div><i>→</i><div>'+inkIcon('twist')+'<b>마지막 반전</b><small>웃음과 여운</small></div></div><div class="storyLoop">'+inkIcon('iterate')+'<span>매일 제작 → 반응 · 요일 · 시간 분석 → 다음 영상 개선</span></div><p class="storyCaption">유행 밈 모방 대신, 손주 생각 · 육아 기억 등 가족 공감 에피소드 중심 기획</p>',
'<small>03　매일의 실험이 만든 성과</small><h3>매일 1편, 2개월 만에 만든 성장</h3><div class="storyNumbers"><div class="storyMilestone"><b>2개월</b><small>매일 1편 제작 · 게시</small></div><div class="storyMilestone primaryMilestone"><small>YOUTUBE 구독자</small><b>5,105</b><small>2개월 만에 5천 명 돌파 · 12.29 기준</small></div><div class="storyMilestone"><b>62만</b><small>단일 영상 최고 조회수</small></div></div><p class="storyCaption">시청자의 반응이 드러나는 소재와 게시 요일 · 시간을 파악하며 다음 콘텐츠에 반영했습니다. 콘텐츠 기획, AI 영상 생성, 편집, 계정 운영과 마케팅을 직접 진행했습니다.</p>']

function visualPlans(i,d){
 const n=appNotes[[2,3,0,1][i]], contribution=['정보 구조 · 시안 제안 · 구현 · 납품','정보 구조 · 반응형 구현 · 기관 제안','돌려보는 3D 브랜드 큐브 · 미니 이벤트 · 한 · 영 전환','AI 잔여량 자동 불러오기 · 갱신 시간 표시'][i]
 const goal='<h4>기획의도 · 타깃</h4><div class="targetGrid">'+n.target.map(diagramCard).join('')+'</div><div class="painGrid">'+n.pain.map(diagramCard).join('')+'</div><div class="intentNote">'+inkIcon('arrow')+'<p>'+n.intent+'</p></div><dl class="planMeta"><dt>기여</dt><dd>'+contribution+'</dd><dt>도구</dt><dd>'+toolsUsed[i]+'</dd></dl>'
 const fixes=fixDiagram(n.fixes)+(n.proposal?menuProposal(n):n.fixNote?'<p class="stateNote">'+n.fixNote+'</p>':'')
 const style='<h4>사용 흐름</h4>'+diagramFlow(n.steps)+'<div class="lookNote"><div class="swatches">'+n.colors.map(c=>'<i style="--swatch:'+c+'"></i>').join('')+'</div><div><h4>비주얼 콘셉트</h4><p>'+n.concept.join(' · ')+'</p></div></div>'+(n.delivery?'<h4>'+(i===0?'제안부터 납품까지':'리디자인 제안 과정')+'</h4>'+processLine(n.delivery):'')+'<p class="stateNote">'+n.state+'</p>'
 return '<div class="visualPlans"><div class="planTabs" role="tablist" aria-label="'+d[0]+' 설계 노트">'+['기획 · 대상','문제와 해결','구조 · 콘셉트'].map((s,k)=>'<button type="button" role="tab" aria-selected="'+(k===0)+'" data-vtab="'+k+'">'+s+'</button>').join('')+'</div>'+[goal,fixes,style].map((s,k)=>'<section class="planPanel" role="tabpanel" '+(k?'hidden':'')+'>'+s+'</section>').join('')+'</div>'
}
function gameNote(i,d,action){
 const n=gameRevisions[i-4]
 return '<div class="gameMemo"><small>'+d[0]+' / 작업 노트</small><h3>'+n.title+'</h3><p>'+n.intent+'</p><div class="gameMeta"><span>1인 프로젝트</span><span>3일</span><span>Git · GitHub · Gemini · ChatGPT</span></div>'+fixDiagram(n.fixes)+'<div class="gameLoop">'+inkIcon('arrow')+'<b>'+n.loop+'</b></div>'+action+'</div>'
}
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-vtab]');if(!button)return
 const box=button.closest('.visualPlans'),idx=Number(button.dataset.vtab)
 box.querySelectorAll('[data-vtab]').forEach((b,k)=>b.setAttribute('aria-selected',String(k===idx)))
 box.querySelectorAll('.planPanel').forEach((p,k)=>p.hidden=k!==idx)
})

const original=['https://seoulwines.com/','https://www.kawfartist.kr/hkor/userMain/hkorMain.do?sso=ok']
function redesign(box,i,d,order){
 box.classList.add('remake','remake'+i)
 box.innerHTML='<div class="remakeInner"><div class="brief"><small>0'+(order+1)+'　/　WEB REDESIGN</small><h3>'+d[0]+'</h3><p>'+[ '용도와 예산부터 고르는 와인 쇼핑몰','신청 · 조회 · 출력을 한 화면에서'][i]+'</p><dl>'+['역할','기간','상태','도구'].map((k,j)=>'<dt>'+k+'</dt><dd>'+(j===3?toolsUsed[i]:d[j+3])+'</dd>').join('')+'</dl><div class="delta"></div><a class="visitNew" href="'+d[6]+'" target="_blank" rel="noopener">작업 사이트 ↗</a> <a href="'+original[i]+'" target="_blank" rel="noopener noreferrer">기존 사이트 ↗</a>'+'</div><div class="compareBox"><div class="switches"><div><button>Before</button><button>After</button></div><div><button>PC</button><button>모바일</button></div></div><div class="machine"></div><p class="compareHint"><span>화면 안에서 스크롤하면 사이트 전체를 볼 수 있어요.<br>화면 밖에서는 포트폴리오가 스크롤됩니다.</span><a class="compareOpen" target="_blank" rel="noopener noreferrer">새 창에서 보기 ↗</a></p></div></div>'
 box.insertAdjacentHTML('beforeend','<div class="redesignNotes"><div><small>DESIGN PROCESS</small><h3>설계 노트</h3><p>'+d[0]+'</p></div>'+summaryPanel(i,d)+'</div>')
 const machine=box.querySelector('.machine'),buttons=box.querySelectorAll('.switches button'),caption=box.querySelector('.delta')
 let after=true,mob=false
 function update(){
 buttons.forEach((b,k)=>b.setAttribute('aria-pressed',String([!after,after,!mob,mob][k])))
 const words=d[14][Number(mob)]
 caption.innerHTML='<small>'+(after?'AFTER':'BEFORE')+'</small><strong>'+words[Number(after)]+'</strong>'
 const dest=after?d[6]:original[i]
 machine.classList.toggle('compact',mob)
 const old=machine.querySelector('.compareViewport');if(old)observer.unobserve(old)
 machine.innerHTML='<div class="device compareViewport '+(mob?'phone':'')+'"><iframe loading="lazy" tabindex="0" referrerpolicy="no-referrer" title="'+d[0]+(after?' 리디자인':' 기존 사이트')+' — 스크롤 가능한 미리보기" width="'+(mob?390:1440)+'" height="'+(mob?830:900)+'"></iframe></div>'
 const viewport=machine.firstElementChild,frame=viewport.querySelector('iframe')
 box.querySelector('.compareOpen').href=dest
 frame.addEventListener('load',()=>{try{const doc=frame.contentDocument;if(!doc?.head)return;const style=doc.createElement('style');style.textContent='html,body{overscroll-behavior:contain!important}';doc.head.append(style)}catch{ /* External sites manage their own scrolling. */ }})
 frame.src=dest
 observer.observe(viewport);fit(machine)
 if(!calm&&window.gsap)gsap.from(machine.firstElementChild,{clipPath:'inset(0 100% 0 0)',duration:.48,ease:'power3.out'})
 }
 buttons.forEach((b,k)=>b.onclick=()=>{if(k<2)after=k===1;else mob=k===3;update()})
 observer.observe(machine);update()
}
const playing=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 target.dataset.inview=String(isIntersecting)
 syncPlay(target)
}),{threshold:.18})
function syncPlay(target){
 const active=target.dataset.inview==='true'&&!calm&&!document.hidden&&target.dataset.paused!=='true'&&!modal.open
 const movie=target.querySelector('video')
 if(!movie)return
 if(active){movie.muted=true;movie.play().catch(()=>{})}else movie.pause()
}
function resetGames(){all('.backPlay').forEach(syncPlay)}
document.addEventListener('visibilitychange',resetGames)
const gameScenes=[]
const gameStatic=()=>calm||innerWidth<=900||innerHeight<580
function gameCase(box,i,d,order,action){
 box.classList.add('gameChapter')
 const n=i-4, clips=['preview/ocean-gameplay-hd.mp4','preview/smash-gameplay-hd.mp4','preview/tire-gameplay-hd.mp4'],posters=['preview/ocean-gameplay-hd.jpg','preview/smash-gameplay-hd.jpg','preview/tire-gameplay-hd.jpg']
 const video='<video muted playsinline preload="metadata" loop poster="'+posters[n]+'" src="'+clips[n]+'" aria-label="'+d[0]+' 실제 플레이 영상"></video>'
 const controls='<div class="gameControls">'+action+'<button type="button" class="pausePlay" aria-pressed="false">Ⅱ　재생 멈춤</button></div>'
 box.innerHTML='<div class="gameStage gameSharedStage" style="--still:url('+posters[n]+')"><div class="gameOpening"><div class="gameIntro"><div><small>0'+(order+1)+' / '+d[1]+' · 실제 플레이</small><h3>'+d[0]+'</h3><p>'+d[2]+'</p></div><button type="button" class="goNote">설계 노트 ↓</button></div><div class="gameStartSlot" aria-hidden="true"></div></div><div class="gameFinish"><div class="gameDock"><div class="gameFrameSlot"><div class="backPlay" data-game="'+n+'">'+video+'</div></div>'+controls+'</div>'+gameNote(i,d,'')+'</div></div>'
 const stage=box.querySelector('.gameStage'),back=box.querySelector('.backPlay'),intro=box.querySelector('.gameIntro'),memo=box.querySelector('.gameMemo'),control=box.querySelector('.gameControls'),buttons=[...control.children]
 gameScenes.push({box,stage,back,intro,memo,control,buttons,start:box.querySelector('.gameStartSlot'),dock:box.querySelector('.gameFrameSlot'),staticMode:null,initialized:false})
 const gameVideo=back.querySelector('video')
 const matchGameFrame=()=>{if(gameVideo.videoWidth&&gameVideo.videoHeight){stage.style.setProperty('--game-ratio',gameVideo.videoWidth+' / '+gameVideo.videoHeight);requestAnimationFrame(gameScroll)}}
 gameVideo.addEventListener('loadedmetadata',matchGameFrame);matchGameFrame()
 playing.observe(back)
 const pause=box.querySelector('.pausePlay')
 pause.onclick=()=>{const stop=back.dataset.paused!=='true';back.dataset.paused=String(stop);pause.setAttribute('aria-pressed',String(stop));pause.textContent=stop?'▶　다시 재생':'Ⅱ　재생 멈춤';syncPlay(back)}
 box.querySelector('.goNote').onclick=()=>{if(gameStatic())memo.scrollIntoView({behavior:calm?'instant':'smooth',block:'start'});else scrollTo({top:scrollY+box.getBoundingClientRect().top+box.offsetHeight-stage.offsetHeight-parseFloat(getComputedStyle(stage).top),behavior:'smooth'})}
}
// Keep one persistent video: only transform it; don't clone, reparent, or seek.
function gameScroll(){
 const staticMode=gameStatic()
 for(const g of gameScenes){
  const {box,stage,back,intro,memo,control,buttons,start,dock}=g
  if(staticMode){
   if(g.staticMode!==true){
    for(const node of [back,intro,memo,...buttons]){node.style.removeProperty('transform');node.style.removeProperty('opacity')}
    intro.inert=false;memo.inert=false;control.inert=false;g.initialized=false
   }
   g.staticMode=true;continue
  }
  const bounds=box.getBoundingClientRect(),changed=g.staticMode!==false
  g.staticMode=false
  if(!changed&&g.initialized&&(bounds.bottom<-180||bounds.top>innerHeight+180))continue
  const stickyTop=parseFloat(getComputedStyle(stage).top)||122
  const raw=clamp((stickyTop-bounds.top)/Math.max(1,box.offsetHeight-stage.offsetHeight))
  const move=phase(raw,.10,.80)
  const a=start.getBoundingClientRect(),b=dock.getBoundingClientRect(),w=back.offsetWidth
  if(w<=0)continue
  const sx=a.width/w,ex=b.width/w
  const dx=(a.left-b.left)*(1-move),dy=(a.top-b.top)*(1-move)
  back.style.transform='translate3d('+dx.toFixed(3)+'px,'+dy.toFixed(3)+'px,0) scale('+(sx+(ex-sx)*move).toFixed(5)+')'
  const introOut=phase(raw,.12,.38),noteIn=phase(raw,.48,.84)
  intro.style.opacity=String(1-introOut);intro.style.transform='translate3d('+(-28*introOut)+'px,0,0)'
  memo.style.opacity=String(noteIn);memo.style.transform='translate3d('+(42*(1-noteIn))+'px,0,0)'
  intro.inert=introOut>.95;memo.inert=noteIn<.85
  buttons.forEach((button,k)=>{
   const p=clamp((raw-(.66+k*.045))/.23),fade=phase(p,0,.48)
   const t=p-1,pop=1+2.15*t*t*t+1.15*t*t
   button.style.opacity=String(fade)
   button.style.transform='translate3d(0,'+(18*(1-pop)).toFixed(2)+'px,0) scale('+(.88+.12*pop).toFixed(4)+')'
  })
  control.inert=raw<.89
  g.initialized=true
 }
}
function fit(el){const f=el.querySelector('iframe');if(!f)return;const parent=f.parentNode,compare=parent.classList.contains('compareViewport'),mini=parent.classList.contains('miniPhone'),seongsu=parent.classList.contains('miniPhoneScreen')||parent.classList.contains('phoneViewport'),scale=(compare||mini||seongsu?parent.clientWidth:parseFloat(getComputedStyle(parent).width))/Number(f.width);if(!(scale>0))return;if(compare||mini||seongsu)f.style.height=(parent.clientHeight/scale)+'px';if(seongsu){const cs=getComputedStyle(parent),radius=Math.max(0,parseFloat(cs.borderTopLeftRadius)-parseFloat(cs.borderTopWidth))/scale;f.style.setProperty('--inner-frame-radius',radius+'px')}f.style.transform='scale('+scale+')'}
const observer=new ResizeObserver(rows=>rows.forEach(r=>fit(r.target)))
studies[3][6]='https://subcheck-mobile-tpwls4470.satinyshark14.chatgpt.site/'
studies[3][7]='모바일 웹앱 열기'
studies[5][6]='https://stressroom.vercel.app/'
studies[5][7]='게임 시작'
const toolsUsed=['Figma · HTML · CSS · JavaScript · Git · GitHub · ChatGPT · Gemini · Claude','Figma · HTML · CSS · JavaScript · Git · GitHub · ChatGPT · Gemini · Claude','Figma · HTML · CSS · JavaScript · Git · GitHub · ChatGPT · Gemini','Figma · JavaScript · Git · GitHub · ChatGPT · Gemini · Claude','Git · GitHub · Gemini · ChatGPT','Git · GitHub · Gemini · ChatGPT','Git · GitHub · Gemini · ChatGPT']
const briefs=[
 ['복잡한 메뉴 · 큰 팝업 · 상품 누끼','목적 · 가격별 탐색과 메뉴 · 배너 정돈','용도 선택','예산 설정','와인 비교','시안 확정 → 반응형 웹 납품 완료'],
 ['홈 화면에 모든 정보 밀집','스크롤 섹션 · 핵심 업무 바로가기','업무 선택','기준 확인','신청 · 출력','2개 시안 · 팀장 직접 전화 제안 · 미채택'],
 ['예약 · 웨이팅과 방문 제약','브랜드 큐브 · 간접 체험 · 상품 탐색','인트로 · 로그인','큐브 · 브랜드 체험','상품 · 장바구니','2주 단위 큐레이션 제안 · 한 · 영 전환 · 쿠폰 리워드 기획'],
 ['결제 · 해지 시점과 AI 한도 확인의 번거로움','구독과 사용량 통합 대시보드','서비스 등록','연결 · 새로고침','상세 사용량 관리','일부 서비스 동기화 확인 · 전체 연동 진행 중'],
 ['수중 빛 · 생물의 외형과 움직임 · 체험감','수중 레퍼런스 · 3D 연출 · 생물 동작과 물소리 개선','탐험 · 발견','포획 · 회수','판매 · 강화','집게 · 채집망 · 작살로 실제 채집 감각 구현'],
 ['잡기 · 던지기 · 충돌하기 어려움','물리 조작 반복 개선 · 파편 · 재질별 타격음','장소 선택','잡기 · 투척','충돌 · 파손','도미노와 다양한 도구로 플레이 선택지 확장'],
 ['인간형 3D 동작과 접촉 · 회피 판정','관절 분리 · 자연스러운 움직임 · 타격 판정 개선','한 발 고정','펀치 · 회피','승패 판정','레벨별 기술 해금으로 단계적 조작 학습']
]
function summaryPanel(i,d){
 if(i<4)return visualPlans(i,d)+'<details class="caseReview"><summary>세부 설계와 회고</summary>'+['핵심 로직','설계 결정','회고'].map((label,k)=>'<div><strong>'+label+'</strong><p>'+d[11+k]+'</p></div>').join('')+'</details>';
 return gameNote(i,d,'');
}
const liveObserver=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(isIntersecting&&!target.firstElementChild){
 const f=document.createElement('iframe')
 f.title=target.dataset.title+' 실제 시작 화면'
 f.width=target.dataset.mobile?'390':'1440'
 f.height=target.dataset.mobile?'830':'920'
 f.tabIndex=-1
 f.src=target.dataset.url
 target.append(f);fit(target)
 }else if(!isIntersecting&&target.firstElementChild)target.replaceChildren()
}),{rootMargin:'220px 0px'})
const subIntroMarkup='<div class="subSequence"><div class="subBeat subFirst"><span>구독료</span><div class="subBars"><i></i><i></i><i></i></div></div><div class="subBeat subSecond"><span>AI 잔여량</span><div class="subMeter"><i></i></div></div><div class="subBeat subThird"><span>한눈에.</span></div></div>'
function showLive(i){
 const el=$('#screen'+i),d=studies[i],mobile=i===3
 el.innerHTML='<a target="_blank" rel="noopener" href="'+d[6]+'" aria-label="'+d[0]+' 새 창에서 열기"><div class="device '+(mobile?'phone':'')+'" data-title="'+d[0]+'" data-url="'+(mobile?'preview/subcheck.html':i===6?'preview/tire-latest/index.html':d[6])+'" '+(mobile?'data-mobile="yes"':'')+'></div></a>'
 const container=el.querySelector('.device')
 observer.observe(container);liveObserver.observe(container)
 if(mobile){
  el.insertAdjacentHTML('beforeend','<div class="subDetailIntro" aria-hidden="true">'+subIntroMarkup+'</div>')
  const intro=el.querySelector('.subDetailIntro'),introMotion=matchMedia('(prefers-reduced-motion: reduce)')
  let armed=true
  const resetIntro=()=>{
   armed=true
   el.classList.remove('subDetailPlaying')
   el.classList.add('subDetailPending')
  }
  resetIntro()
  intro.addEventListener('animationend',event=>{
   if(event.target===intro&&event.animationName==='subDetailFade')el.classList.remove('subDetailPlaying')
  })
  const introObserver=new IntersectionObserver(([entry])=>{
   // A small hysteresis prevents replay from a tiny scroll around the cutoff.
   if(!entry.isIntersecting||entry.intersectionRatio<=.10){resetIntro();return}
   if(!armed||entry.intersectionRatio<.32)return
   armed=false
   el.classList.remove('subDetailPending','subDetailPlaying')
   if(calm||introMotion.matches)return
   void intro.offsetWidth
   el.classList.add('subDetailPlaying')
  },{threshold:[0,.10,.32]})
  introObserver.observe(el)
 }
}
const host=$('#about')
const menu=document.createElement('div');menu.className='caseMenu';host.append(menu)
;[2,3,0,1,4,5,6].forEach((i,order)=>{const d=studies[i]
 const id='case'+order
 const label=['서울와인','예술인경력','성수팝','서브체크','해루질','스트레스룸','타이어 파이트'][i]
 menu.insertAdjacentHTML('beforeend','<a href="#'+id+'">'+label+'</a>')
 const box=document.createElement('div');box.id=id;box.className='study'
 const action=d[6]?'<a class="cta" target="_blank" rel="noopener" href="'+d[6]+'">'+d[7]+' ↗</a>':''
 if(i<2||i>=4){if(i<2)redesign(box,i,d,order);else gameCase(box,i,d,order,action);host.append(box);return}
 box.innerHTML='<div class="studyHead"><small>0'+(order+1)+' / 07　 '+d[1]+'</small><h3>'+d[0]+'</h3><p>'+d[2]+'</p></div><div class="studyBody"><div class="stickyArt"><div class="exhibit e'+i+'" id="screen'+i+'"></div></div><div class="studyCopy"><dl>'+['역할 · 팀','작업 기간','배포 상태'].map((x,k)=>'<dt>'+x+'</dt><dd>'+d[k+3]+'</dd>').join('')+'</dl>'+summaryPanel(i,d)+action+(i===0?' <a class="aux" target="_blank" rel="noopener" href="https://seoul-wine-admin-preview.vercel.app/admin/">관리자 미리보기 ↗</a>':'')+'</div></div>'
 host.append(box)
 const el=$('#screen'+i)
 if(i===2)el.innerHTML="";else showLive(i)
 
 box.querySelectorAll('.studyHead,.insight').forEach(x=>reveal.observe(x))
})
// Position the marketing case between the mobile apps and redesigns.
$('#case1').after($('#story'),$('#channelMetrics'))
all('.words article').forEach((el,i)=>{el.innerHTML=storyPanels[i];el.querySelector('h3')?.classList.add('storyHeading')})
menu.querySelector('a[href="#case1"]').insertAdjacentHTML('afterend','<a href="#story">이슬이</a>')
const caseLinks=all('.caseMenu a'),boxes=caseLinks.map(a=>$(a.hash))
let currentCase=-1
function highlight(){
 if(document.body.classList.contains('inCover'))return
 const n=boxes.findIndex(b=>{let r=b.getBoundingClientRect();return r.top<innerHeight*.48&&(r.bottom>innerHeight*.48||(b.id==='story'&&$('#channelMetrics').getBoundingClientRect().bottom>innerHeight*.48))})
 if(currentCase===n)return;currentCase=n
 caseLinks.forEach((a,i)=>a.classList.toggle('chosen',n===i))
 if(n!==-1&&menu.scrollWidth>menu.clientWidth+1)menu.scrollLeft=caseLinks[n].offsetLeft-menu.clientWidth/2+caseLinks[n].clientWidth/2
}
addEventListener('scroll',highlight,{passive:true});highlight()

const wall=$('.posterWall'),desk=$('.newsDesk')
let newsIndex=-1
const posterOrder=pieces.map(p=>p[0]);rangePlaceholder()
function rangePlaceholder(){const r=$('#bannerRange');r.max=posterOrder.length-1}
posterOrder.forEach((key,i)=>{
 const title=pieces.find(x=>x[0]===key)[1],wide=key==='b2'||key==='b6'
 const button=document.createElement('button')
 button.className='post '+(wide?'wide':key==='b10'?'tall':'')
 button.innerHTML='<figure><img alt="" '+(key.startsWith('prints/')?'src="'+key+'"':wide?'src="'+artPath(key)+'"':'data-k="'+key+'"')+'></figure><b>'+title+' ↗</b>'
 button.onclick=()=>openArt(key,title)
 wall.append(button)
})
// Gallery and cover flow use native vertical scroll and the same keyboard controls.
const programs=[
 ['성수팝','APP · 01','손끝으로 돌려보는 성수동 팝업','preview/seongsu-lite.html?v=1','SEONGSU<br>POP'],
 ['서브체크','APP · 02','구독료와 남은 사용량을 한눈에','preview/subcheck.html','Subcheck'],
 ['서울와인','WEB · 03','용도와 예산으로 찾는 와인 · 납품 완료','https://tpwls4470.github.io/wine/assets/purpose-2.png'],
 ['예술인경력정보시스템','WEB · 04','홈페이지 리디자인','https://tpwls4470.github.io/teamproject/assets/artists-singer.webp'],
 ['심해 해루질','GAME · 05','잠수하고 채집해 장비를 키우는 바다 탐험','art/deep.jpg'],
 ['스트레스룸','GAME · 06','사물을 던지고 부수는 1인칭 액션','preview/s.jpg'],
 ['타이어 파이트','GAME · 07','타이어에 한 발씩 넣고 겨루는 복싱','preview/tire-play-71067f3.jpg']
]
const strip=$('.strip')
strip.innerHTML=programs.map(([name,type,caption,src,brand],i)=>{
 const frame='<iframe tabindex="-1" '+(i===0?'loading="eager" scrolling="no" data-seongsu-preview="true" data-src="'+src+'"':'loading="lazy" src="'+src+'"')+' width="390" height="820" title="'+name+' 홈"></iframe>'
 const phone='<div class="miniPhone">'+(i===0?'<div class="miniPhoneScreen">'+frame+'</div>':frame)+'</div>'
 let visual
 if(i===0)visual='<div class="miniBrand">'+brand+'</div>'+phone
 else if(i===1)visual=phone
 else if(i===2)visual='<div class="winePhase"><span class="winePhaseBefore">BEFORE</span><span class="winePhaseAfter">AFTER</span></div><div class="wineDemo"><div class="wineBrowser"><div class="wineChrome"><i></i><i></i><i></i></div><div class="wineScreen"><div class="wineLayer wineBefore"><iframe tabindex="-1" title="기존 서울와인 사이트" data-src="'+original[0]+'"></iframe></div><div class="wineLayer wineAfter"><iframe tabindex="-1" title="리디자인 서울와인 사이트" data-src="'+studies[0][6]+'"></iframe></div><div class="wineSweep"></div></div></div></div>'
 else if(i===3){
  const photos=[['original',100],['original',25],['original',50],['original',75],['singer',100],['original',0]]
  visual='<div class="artistStrip"><div class="artistTrack">'+[...photos,...photos].map(([file,pos])=>'<div class="artistShot"><img loading="lazy" decoding="async" src="https://tpwls4470.github.io/teamproject/assets/artists-'+file+'.webp" style="object-position:'+pos+'% center" alt=""></div>').join('')+'</div></div>'
 }else{
  const clip=['ocean','smash','tire'][i-4]
  visual='<video class="workGameVideo" muted playsinline loop preload="none" poster="preview/'+clip+'-gameplay-hd.jpg" data-src="preview/'+clip+'-gameplay-hd.mp4"></video>'
 }
 return '<a class="workSlide w'+i+'" href="#case'+i+'"'+(i===1?' aria-label="서브체크 · 구독료와 AI 잔여량을 한눈에"':'')+'><div class="still" aria-hidden="true">'+visual+'</div><div class="workLabel"><small>'+type+'</small><h3>'+name+'</h3>'+(i===1?'':'<p>'+caption+'</p>')+'</div>'+(i===1?'<div class="subCardText" aria-hidden="true">구독료와 AI 잔여량을 한눈에</div>':'')+'<span class="workOpen" aria-hidden="true"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 18 18 6M8 6h10v10" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></span></a>'
}).join('')
all('.miniPhone').forEach(el=>observer.observe(el))
const slides=all('.workSlide'),posters=all('.posterWall .post')
function sizeGameCards(){
 const available=strip.clientHeight
 if(!available)return
 slides.slice(4).forEach(card=>{
  const video=card.querySelector('.workGameVideo'),ratio=video.videoWidth&&video.videoHeight?video.videoWidth/video.videoHeight:1600/758
  card.style.setProperty('--game-ratio',ratio)
  card.style.setProperty('--game-card-cap',Math.max(100,available*ratio)+'px')
 })
}
new ResizeObserver(sizeGameCards).observe(strip)
slides.slice(4).forEach(card=>card.querySelector('video').addEventListener('loadedmetadata',sizeGameCards))
sizeGameCards()
const bannerName=$('#bannerName'),range=$('#bannerRange'),keys=all('.railKeys button')
$('.dots').innerHTML=slides.map((el,i)=>'<button aria-label="'+programs[i][0]+' 선택"></button>').join('')
const marks=all('.dots button')
let posterAt=-1,workAt=-1,workVisible=false
const workMotion=matchMedia('(prefers-reduced-motion: reduce)')
const syncWorkPreviews=()=>{
 slides.forEach((el,k)=>{
  const active=k===workAt&&workVisible&&!calm&&!workMotion.matches&&!document.hidden
  const wasActive=el.classList.contains('is-previewing'),entering=active&&!wasActive
  if(entering){
   // Force a fresh animation instance when returning to an earlier card.
   el.classList.remove('is-previewing')
   void el.offsetWidth
   el.classList.add('is-previewing')
  }else if(!active&&wasActive)el.classList.remove('is-previewing')
  if(k===0&&active!==wasActive)el.dispatchEvent(new Event('seongsu-card-state'))
  const video=el.querySelector('.workGameVideo')
  if(video){
   if(active){
    if(!video.hasAttribute('src'))video.src=video.dataset.src
    if(entering){try{video.currentTime=0}catch{}}
    video.muted=true
    if(video.paused)video.play().catch(()=>{})
   }else if(!video.paused)video.pause()
  }
  if(k===2&&workVisible){
   el.querySelectorAll('.wineLayer iframe').forEach(frame=>{
    if(!frame.hasAttribute('src'))frame.src=frame.dataset.src
   })
  }
 })
}
const workPreviewObserver=new IntersectionObserver(([entry])=>{
 if(!entry.isIntersecting||entry.intersectionRatio<=.12)workVisible=false
 else if(entry.intersectionRatio>=.30)workVisible=true
 syncWorkPreviews()
},{threshold:[0,.12,.30]})
workPreviewObserver.observe(strip)
document.addEventListener('visibilitychange',syncWorkPreviews)
workMotion.addEventListener('change',syncWorkPreviews)
const wineScreen=$('.wineScreen')
new ResizeObserver(entries=>{
 for(const {target,contentRect} of entries){
  const scale=contentRect.width/1600
  target.style.setProperty('--wine-scale',scale)
  target.style.setProperty('--wine-height',Math.ceil(contentRect.height/Math.max(scale,.01))+'px')
 }
}).observe(wineScreen)
const num2=n=>String(n).padStart(2,'0')
function activateWork(i){
 if(workAt===i)return
 workAt=i;$('#workCount').textContent=num2(i+1)+' / 07'
 keys[0].disabled=i===0;keys[1].disabled=i===6
 marks.forEach((m,k)=>m.setAttribute('aria-pressed',i===k))
 slides.forEach((el,k)=>el.tabIndex=k===i?0:-1)
 syncWorkPreviews()
}
function activatePoster(i){
 if(posterAt===i)return
 posterAt=i;range.value=i
 $('#bannerCount').textContent=num2(i+1)+' / '+num2(posterOrder.length)
 bannerName.textContent=pieces.find(p=>p[0]===posterOrder[i])[1]
 posters.forEach((el,k)=>{el.tabIndex=k===i?0:-1;el.setAttribute('aria-label',pieces.find(p=>p[0]===posterOrder[k])[1]+(i===k?' 확대':' 선택'))})
}
function makeRail(section,stage,items,select,project){
 const pin=section.firstElementChild,last=items.length-1
 const lead=project?.6:.23,tail=.24
 let position=0,target=0,raf=0,stamp=0,inside=false,active=-2,step=0
 function measure(){step=items[0].offsetWidth;active=-2}
 function paint(p){
   if(active===p)return
   active=p;select(Math.max(0,Math.round(p)))
   for(let i=0;i<items.length;i++){
     const d=i-p,a=Math.abs(d),el=items[i],side=Math.sign(d)
     const show=a<(project?2.6:4.4)
     el.style.visibility=show?'visible':'hidden'
     if(!show)continue
     const edge=Math.min(a,1)
     const x=project?step*(d*.77+side*edge*.19):step*(d*.5+side*edge*.36)
     const scale=project?1-edge*.27:1-edge*.23-Math.min(2,Math.max(0,a-1))*.095
     const angle=project?d*-5:side*-Math.min(57,edge*42+Math.max(0,a-1)*9)
     el.style.transform='translate(-50%,-50%) translate3d('+x+'px,0,0) rotateY('+angle+'deg) scale('+scale+')'
     el.style.zIndex=String(100-Math.round(a*14))
     el.style.opacity=String(project?Math.max(0,1-Math.max(0,a-.16)*.55):Math.max(0,1-a*.25))
     el.style.pointerEvents=a<2.6?'auto':'none'
   }
 }
 function tick(now){
   raf=0
   const dt=Math.min(64,Math.max(1,now-stamp));stamp=now
   position+=(target-position)*(1-Math.exp(-dt/(project?74:58)))
   if(Math.abs(position-target)<.001)position=target
   paint(position)
   if(position!==target)raf=requestAnimationFrame(tick)
 }
 function sync(){
   const r=section.getBoundingClientRect(),near=r.bottom>=0&&r.top<=innerHeight
   if(!near||calm){
     if(raf)cancelAnimationFrame(raf)
     raf=0;inside=false
     if(calm)paint(position=Math.round(Math.max(0,position)))
     return
   }
   const distance=Math.max(1,section.offsetHeight-pin.offsetHeight)
   const raw=clamp(-r.top/distance)*(last+lead+tail)-lead
   target=Math.max(0,Math.min(last,raw))
   if(project){
     target=Math.floor(target)+phase(target%1,.095,.905)
     if(raw<0)target=-.08*(1-phase(raw,-lead,-.06))
   }
   if(!inside||!step){measure();inside=true;position=target;paint(position)}
   if(position!==target&&!raf){stamp=performance.now();raf=requestAnimationFrame(tick)}
 }
 function go(value,instant=false){
   const i=Math.min(last,Math.max(0,value))
   if(calm){position=target=i;paint(i);return}
   const span=section.offsetHeight-pin.offsetHeight
   const y=scrollY+section.getBoundingClientRect().top+span*(i+lead)/(last+lead+tail)
   scrollTo({top:y,behavior:instant?'instant':'smooth'})
 }
 let from=null,ignore=false
 stage.onpointerdown=e=>{from=e.clientX;ignore=false}
 stage.onpointerleave=()=>{if(!ignore)from=null}
 stage.onpointermove=e=>{
   if(from!==null&&Math.abs(from-e.clientX)>12){stage.setPointerCapture(e.pointerId);ignore=true}
 }
 stage.onpointerup=e=>{
   if(from!==null&&Math.abs(from-e.clientX)>28)go(Math.round(position)+Math.sign(from-e.clientX))
   from=null
 }
 stage.onpointercancel=()=>{from=null;ignore=false}
 stage.ondragstart=()=>false
 items.forEach((el,i)=>el.onclick=e=>{
   if(ignore&&e.detail){ignore=false;e.preventDefault();return}
   if(!project){e.preventDefault();if(i===posterAt)openArt(posterOrder[i],bannerName.textContent);else go(i)}
 })
 stage.onkeydown=e=>{
   if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();go(Math.round(position)+(e.key==='ArrowLeft'?-1:1))}
 }
 new ResizeObserver(()=>{measure();sync();paint(position)}).observe(stage)
 measure();paint(0)
 return {sync,go}
}
const projectRail=makeRail($('#projects'),strip,slides,activateWork,true)
const campaigns=makeRail($('#banners'),wall,posters,activatePoster,false)
keys.forEach((b,k)=>b.onclick=()=>projectRail.go(workAt+(k?1:-1)))
marks.forEach((b,k)=>b.onclick=()=>projectRail.go(k))
range.oninput=()=>campaigns.go(+range.value,true)
all('.bannerUI [data-by]').forEach(b=>b.onclick=()=>campaigns.go((posterAt+Number(b.dataset.by)+posterOrder.length)%posterOrder.length))
$('#posterOpen').onclick=()=>openArt(posterOrder[posterAt],bannerName.textContent)

series.forEach(([title,images],i)=>{
 let b=document.createElement('button')
 b.innerHTML='<span>0'+(i+1)+'</span><b>'+title+'</b><span>'+images.length+'장　↗</span>'
 b.onclick=()=>showNews(i)
 b.onpointerenter=()=>focusNews(i)
 b.onfocus=()=>focusNews(i)
 $('.newsList').append(b)
 let c=document.createElement('button')
 c.innerHTML='<img loading="lazy" src="'+artPath('news'+images[0])+'" alt="'+title+'">'
 c.onclick=()=>showNews(i)
 $('.newsFan').append(c)
})
const fan=all('.newsFan button'),newsRows=all('.newsList button')
function focusNews(index){
 newsIndex=index
 newsRows.forEach((b,k)=>b.classList.toggle('current',k===index))
 fan.forEach((c,i)=>{
 const d=(i-index+series.length)%series.length
 c.style.zIndex=10-d;c.inert=!!d;c.style.opacity=d<4?1:0
 c.style.transform='translate(-50%,-50%) translate3d('+(d%2?-d*6:d*6)+'%,'+d*1+'%,'+(-d*22)+'px) rotate('+(d%2?-d*6:d*6)+'deg)'
 })
}
focusNews(0)
function collections(){
 projectRail.sync();campaigns.sync()
 const nr=desk.getBoundingClientRect()
 if(!calm&&nr.top<innerHeight&&nr.bottom>0&&!desk.matches(':hover,:focus-within')){
 const n=Math.round(clamp((innerHeight*.6-nr.top)/nr.height)*(series.length-1))
 if(newsIndex!==n)focusNews(n)
 }
}

const navBtn=$('#navBtn'),mainNav=$('#mainNav')
function toggleNav(open){navBtn.setAttribute('aria-expanded',open);mainNav.classList.toggle('show',open)}
navBtn.onclick=()=>toggleNav(!mainNav.classList.contains('show'))
document.addEventListener('click',e=>{if(e.target!==navBtn)toggleNav(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleNav(false)})
const landingLogos=["<svg aria-hidden=\"true\" viewBox=\"0 0 220 84\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n            <rect x=\"2\" y=\"2\" width=\"216\" height=\"80\" rx=\"8\" fill=\"#D51224\"/>\n            <rect x=\"6\" y=\"6\" width=\"208\" height=\"72\" rx=\"6\" fill=\"#FFFFFF\"/>\n            <text x=\"110\" y=\"46\" text-anchor=\"middle\" fill=\"#D51224\" font-family=\"Oswald, Impact, sans-serif\" font-weight=\"700\" font-size=\"38\" letter-spacing=\"1.5\">FIVE GUYS</text>\n            <rect x=\"18\" y=\"53\" width=\"184\" height=\"20\" rx=\"4\" fill=\"#D51224\"/>\n            <text x=\"110\" y=\"67\" text-anchor=\"middle\" fill=\"#FFFFFF\" font-family=\"Oswald, sans-serif\" font-weight=\"700\" font-size=\"12.5\" letter-spacing=\"2.2\">BURGERS and FRIES</text>\n          </svg>","<svg class=\"brandDyson\" viewBox=\"0 0 99 37.7\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"dyson\"><path fill=\"currentColor\" d=\"M14,18.7c0,2.5-2,4.5-4.5,4.5c-2.5,0-4.5-2-4.5-4.5c0-2.5,2-4.5,4.5-4.5l4.5,0L14,18.7z M19,0.2H14v9.1c-1.7,0-3.4,0-4.5,0c-5.2,0-9.4,4.2-9.4,9.4c0,5.2,4.2,9.4,9.4,9.4c5.2,0,9.4-4.2,9.4-9.4c0-2.6,0-9.4,0-9.4L19,0.2z\" /><path fill=\"currentColor\" d=\"M68.7,23.2c2.5,0,4.5-2,4.5-4.5c0-2.5-2-4.5-4.5-4.5c-2.5,0-4.5,2-4.5,4.5C64.3,21.2,66.3,23.2,68.7,23.2 M59.4,18.7c0-5.2,4.2-9.4,9.4-9.4c5.2,0,9.4,4.2,9.4,9.4c0,5.2-4.2,9.4-9.4,9.4C63.6,28.1,59.4,23.9,59.4,18.7\" /><path fill=\"currentColor\" d=\"M93.9,18.7c0-2.4-2-4.4-4.4-4.4c-2.4,0-4.4,2-4.4,4.4c0,1.2,0,9,0,9c-2.5,0-4.9,0-4.9,0s0-6.4,0-9c0-5.2,4.2-9.4,9.4-9.4c5.2,0,9.4,4.2,9.4,9.4c0,2.6,0,9,0,9s-2.4,0-4.9,0C93.9,27.7,93.9,19.9,93.9,18.7\" /><path fill=\"currentColor\" d=\"M47.9,15.5c-0.7-0.5-0.5-1.3,0.7-1.6c1.5-0.4,4.1-0.1,6.3,0.9l2.3-3.2c-1-0.8-3.2-1.9-6.4-2.1c0,0-5.4-0.7-7.6,3.4c0,0-1.9,3.8,1.9,6.2c2.3,1.4,6.3,2,7.6,2.6c1,0.6,0.7,1.7-0.8,2c-2.6,0.6-6-0.9-7.1-1.7l-2.4,3.3c1.6,1.2,3.6,2.3,6.8,2.8c0,0,5.1,0.9,7.9-2.6c0.5-0.6,2.8-4.9-1.8-7.4C52.9,16.8,49.1,16.2,47.9,15.5\" /><path fill=\"currentColor\" d=\"M24.9,31.3c0.2,0.1,2.5,1.7,4.7,1.7c5.4,0.1,5.7-5.5,5.7-6.8c-1,1.1-3.1,1.8-4.4,1.8c-5.2,0-9.3-4-9.3-9.2c0-2.6,0-9.1,0-9.1s2.4,0,4.9,0c0,0,0,8,0,9.1c0,2.4,2,4.4,4.4,4.4c2.4,0,4.4-2,4.4-4.4c0-1,0-9.1,0-9.1c2.5,0,4.9,0,4.9,0l0,9.1c0,8.1,0.4,16.4-7.5,18.3c-5.9,1.4-10.1-2.3-10.4-2.5L24.9,31.3z\" /></svg>","<span class=\"metaBrand\"><svg  viewBox=\"0 0 24 14\" fill=\"none\" aria-hidden=\"true\">\n            <path d=\"M5.5 11.5C3.01472 11.5 1 9.48528 1 7C1 4.51472 3.01472 2.5 5.5 2.5C8.5 2.5 10.5 7 12 7C13.5 7 15.5 2.5 18.5 2.5C20.9853 2.5 23 4.51472 23 7C23 9.48528 20.9853 11.5 18.5 11.5C15.5 11.5 13.5 7 12 7C10.5 7 8.5 11.5 5.5 11.5Z\" stroke=\"#1687f5\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n          </svg><span>Meta <b>AI</b></span></span>","<img src=\"https://tpwls4470.github.io/GODIVA/logos/godiva_logo_horizontal_gold_transparent.png\" alt=\"\">","<img src=\"https://tpwls4470.github.io/BIBIGO/logos/bibigo-official.svg\" alt=\"\">"];

const sequence=[1,3,4,0,2];projects.splice(0,5,...sequence.map(i=>projects[i]));sites.splice(0,5,...sequence.map(i=>sites[i]));
function gallery(id,items,render){
 const root=$(id),list=root.querySelector('.choice'),stage=root.querySelector('.single')
 let active=-1,x=0
 function select(i){
 if(i===active)return
 const prev=active
 active=i
 Array.from(list.children).forEach((btn,k)=>btn.setAttribute('aria-pressed',String(i===k)))
 render(stage,i)
 if(!calm&&prev>=0)stage.animate([{opacity:.25,clipPath:i>prev?'inset(0 0 85% 0)':'inset(85% 0 0 0)'},{opacity:1,clipPath:'inset(0)'}],{duration:420,easing:'cubic-bezier(.2,.7,.2,1)'})
 hydrate()
 }
 items.forEach((name,k)=>{
 const b=document.createElement('button')
 b.innerHTML='<small>0'+(k+1)+'</small><span>'+name+'</span><i>→</i>'
 b.onclick=()=>select(k)
 list.append(b)
 })
 function step(dir){select((active+dir+items.length)%items.length)}
 stage.ontouchstart=e=>x=e.touches[0].clientX
 stage.ontouchend=e=>{const dx=x-e.changedTouches[0].clientX;if(Math.abs(dx)>50)step(Math.sign(dx))}
 root.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();step(e.key==='ArrowLeft'?-1:1);list.children[active].focus({preventScroll:true})}}
 select(0)
}

const landingRoot=$('#work'),landingShow=landingRoot.querySelector('.showroom'),landingNav=landingShow.querySelector('.choice'),landingStage=landingShow.querySelector('.single')
landingRoot.classList.add('landingJourney')
landingNav.classList.add('brandRail')
landingStage.innerHTML='<div class="landingHud"><span class="landingCount">01 / 05</span><div class="landingMeter" aria-hidden="true"><i></i></div><a class="landingVisit" target="_blank" rel="noopener">사이트 열기 ↗</a></div><div class="landingFrame"><div class="landingLoading">랜딩페이지 준비 중…</div></div><div class="landingFoot"><span>화면 안: 스크롤 · 드래그 · 클릭으로 체험<br>화면 밖: 다음 포트폴리오 섹션으로 이동</span><span class="landingPercent" aria-live="off">0%</span></div>'
const landingViewport=landingStage.querySelector('.landingFrame'),landingCache=new Map()
let landingAt=-1,landingRatio=0
function landingProgress(q){
 landingRatio=Math.max(0,Math.min(1,q))
 landingStage.querySelector('.landingMeter i').style.width=landingRatio*100+'%'
 landingStage.querySelector('.landingPercent').textContent=Math.round(landingRatio*100)+'%'
}
function refreshLandingPosition(){
 const f=landingCache.get(landingAt);if(!f||f.dataset.loaded!=='true')return
 try{
  const root=f.contentDocument.scrollingElement,max=Math.max(0,root.scrollHeight-f.contentWindow.innerHeight)
  landingProgress(max?root.scrollTop/max:0)
 }catch{}
}
function landingInteractive(t){
 if(!t?.closest)return false
 if(t.closest('a,button,input,select,textarea,label,summary,[role="button"],[role="slider"],[contenteditable="true"],[draggable="true"],canvas,video,[data-no-drag]'))return true
 for(let e=t,n=0;e&&n<5;e=e.parentElement,n++){
  const cur=e.ownerDocument.defaultView.getComputedStyle(e).cursor
  if(['grab','grabbing','ew-resize','ns-resize','move','crosshair'].includes(cur))return true
 }
 return false
}
function setupLandingDrag(f,i){
 const d=f.contentDocument,w=f.contentWindow,root=d.scrollingElement
 if(!d||!w||!root)return
 const style=d.createElement('style')
 style.textContent='html{scroll-behavior:auto!important;scrollbar-width:none!important;overscroll-behavior:contain!important}body{overscroll-behavior:contain!important}::-webkit-scrollbar{display:none!important}html.portfolio-dragging,html.portfolio-dragging *{user-select:none!important;cursor:grabbing!important}'
 d.head.append(style)
 let drag=null,suppressClick=false
 function readPosition(){if(i===landingAt)refreshLandingPosition()}
 w.addEventListener('scroll',readPosition,{passive:true})
 d.addEventListener('pointerdown',e=>{
  if(e.pointerType!=='mouse'||e.button!==0||landingInteractive(e.target))return
  drag={y:e.clientY,x:e.clientX,top:root.scrollTop,id:e.pointerId,moved:false}
 },true)
 d.addEventListener('pointermove',e=>{
  if(!drag||drag.id!==e.pointerId)return
  const dy=e.clientY-drag.y,dx=e.clientX-drag.x
  if(!drag.moved){
   if(Math.abs(dy)<7||Math.abs(dy)<Math.abs(dx))return
   drag.moved=true;d.documentElement.classList.add('portfolio-dragging')
   try{d.documentElement.setPointerCapture(e.pointerId)}catch{}
  }
  e.preventDefault();w.scrollTo({top:drag.top-dy,behavior:'instant'})
 },{capture:true,passive:false})
 function end(e){if(!drag||drag.id!==e.pointerId)return;suppressClick=drag.moved;drag=null;d.documentElement.classList.remove('portfolio-dragging');if(suppressClick)setTimeout(()=>suppressClick=false,180)}
 d.addEventListener('pointerup',end,true);d.addEventListener('pointercancel',end,true)
 d.addEventListener('dragstart',e=>{if(drag)e.preventDefault()},true)
 d.addEventListener('click',e=>{if(suppressClick){e.preventDefault();e.stopImmediatePropagation();suppressClick=false}},true)
 const sync=()=>{if(i===landingAt)refreshLandingPosition()}
 const watcher=new ResizeObserver(sync);watcher.observe(d.documentElement);if(d.body)watcher.observe(d.body);f._landingWatcher=watcher
 d.fonts?.ready.then(sync);setTimeout(sync,400);setTimeout(sync,1200)
}
function landingFrame(i){
 if(landingCache.has(i))return landingCache.get(i)
 const f=document.createElement('iframe');f.src=sites[i];f.title=projects[i][1]+' 실제 랜딩페이지';f.width=1920;f.height=1080;f.tabIndex=-1;f.loading='eager';f.setAttribute('aria-hidden','true');f.inert=true
 f.style.visibility='hidden'
 f.onload=()=>{f.dataset.loaded='true';try{setupLandingDrag(f,i)}catch{};if(i===landingAt){landingViewport.querySelector('.landingLoading').hidden=true;refreshLandingPosition()}}
 landingViewport.append(f);landingCache.set(i,f)
 return f
}
function chooseLanding(i){
 if(landingAt===i)return
 landingAt=i
 landingNav.querySelectorAll('button').forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)))
 landingStage.querySelector('.landingCount').textContent=String(i+1).padStart(2,'0')+' / 05'
 landingStage.querySelector('.landingVisit').href=sites[i]
 landingStage.querySelector('.landingVisit').setAttribute('aria-label',projects[i][1]+' 실제 사이트 새 창 열기')
 const active=landingFrame(i)
 landingCache.forEach((f,k)=>{const on=k===i;f.style.visibility=on?'visible':'hidden';f.inert=!on;f.tabIndex=on?0:-1;f.setAttribute('aria-hidden',String(!on));if(!on&&Math.abs(k-i)>1){f._landingWatcher?.disconnect();f.remove();landingCache.delete(k)}})
 active.style.visibility='visible';active.inert=false;active.tabIndex=0;active.setAttribute('aria-hidden','false')
 landingViewport.querySelector('.landingLoading').hidden=active.dataset.loaded==='true'
 landingProgress(0);refreshLandingPosition()
}
function landingScroll(){
 if(landingAt>=0)return
 const r=landingRoot.getBoundingClientRect()
 if(r.top<innerHeight+250&&r.bottom>0)chooseLanding(0)
}
projects.forEach((p,i)=>{
 const btn=document.createElement('button');btn.type='button';btn.className='brandSelector';btn.innerHTML=landingLogos[i];btn.title=p[1];btn.setAttribute('aria-label',p[1]+' 랜딩페이지 선택');btn.setAttribute('aria-pressed',String(i===0))
 btn.onclick=()=>chooseLanding(i)
 landingNav.append(btn)
})
// Mouse-dragging the outer area scrolls the portfolio instead of the embedded page.
let outerDrag=null,outerSuppress=false
landingRoot.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button===0&&!e.target.closest('.landingFrame')&&!landingInteractive(e.target))outerDrag={id:e.pointerId,y:e.clientY,x:e.clientX,top:scrollY,moved:false}})
landingRoot.addEventListener('pointermove',e=>{if(!outerDrag||outerDrag.id!==e.pointerId)return;const dy=e.clientY-outerDrag.y,dx=e.clientX-outerDrag.x;if(!outerDrag.moved){if(Math.abs(dy)<7||Math.abs(dy)<Math.abs(dx))return;outerDrag.moved=true;landingRoot.classList.add('dragging');try{landingRoot.setPointerCapture(e.pointerId)}catch{}}e.preventDefault();window.scrollTo({top:outerDrag.top-dy,behavior:'instant'})},{passive:false})
function endOuter(e){if(!outerDrag||e.pointerId!==outerDrag.id)return;outerSuppress=outerDrag.moved;outerDrag=null;landingRoot.classList.remove('dragging');setTimeout(()=>outerSuppress=false,180)}
landingRoot.addEventListener('pointerup',endOuter);landingRoot.addEventListener('pointercancel',endOuter)
landingRoot.addEventListener('click',e=>{if(outerSuppress){e.preventDefault();e.stopImmediatePropagation();outerSuppress=false}},true)
new ResizeObserver(()=>{landingViewport.style.setProperty('--landingScale',landingViewport.clientWidth/1920);refreshLandingPosition()}).observe(landingViewport)
// Each cut follows an actual content-section boundary measured in the supplied full-size artwork.
// All source pixels are preserved, and columns are balanced without splitting a content section.
const detailCuts=[[1000,10000,[0,1360,2451,3120,3797,4958,6255,7385,8739,10000]],[1001,9688,[0,1333,2594,3260,3927,5103,6219,7680,8532,9688]],[1000,11531,[0,1394,2577,4211,5348,6663,8020,9990,11531]],[1000,10000,[0,1300,2560,3780,5020,6220,7460,8640,10000]],[1000,12073,[0,1320,2608,3147,4078,5125,6056,7256,7891,8467,9060,9956,11455,12073]],[1001,11190,[0,1423,2474,3520,4744,5984,6911,7954,9045,9928,11190]],[1000,10000,[0,941,1760,2500,3520,4994,6521,7500,8521,9158,10000]]]
function detailColumns(bounds){
 const n=bounds.length-1,total=bounds[n];let best=[1,2],score=Infinity
 for(let a=1;a<n-1;a++)for(let b=a+1;b<n;b++){
  const sizes=[bounds[a],bounds[b]-bounds[a],total-bounds[b]]
  const cost=sizes.reduce((sum,h)=>sum+(h-total/3)**2,0)
  if(cost<score){score=cost;best=[a,b]}
 }
 return [bounds.slice(0,best[0]+1),bounds.slice(best[0],best[1]+1),bounds.slice(best[1])]
}
gallery('#details',detailNames.map(n=>n.split(' · ')[0]),(stage,i)=>{
 const name=detailNames[i],src='art/d'+i+'.webp',[w,h,bounds]=detailCuts[i]
 const columns=detailColumns(bounds).map(col=>'<span class="detailColumn">'+col.slice(0,-1).map((start,j)=>{
  const height=col[j+1]-start
  return '<span class="detailSlice" style="--slice-ratio:'+w+'/'+height+';--slice-top:'+(-start/height*100).toFixed(6)+'%"><img src="'+src+'" alt="" aria-hidden="true"></span>'
 }).join('')+'</span>').join('')
 stage.innerHTML='<div class="detailPair"><div class="detailHero"><small>대표 화면</small><button class="print" aria-label="'+name+' 전체 상세페이지 확대"><img src="art/p'+i+'.webp" alt="'+name+' 대표 이미지"></button></div><div class="detailOverview"><small>전체 구성 · 왼쪽 열부터 순서대로</small><button class="fullDetail" aria-label="'+name+' 전체 상세페이지 확대"><span class="detailSlices">'+columns+'</span></button></div></div><div class="legend"><b>'+name+'</b><button>전체 보기 ↗</button></div>'
 stage.querySelectorAll('button').forEach(b=>b.onclick=()=>openArt('d'+i,name))
})
let totals={
  "youtube": {
    "views": 4091354,
    "followers": 5105,
    "likes": 30808,
    "date": "2026-12-29",
    "followersDate": "2026-12-29",
    "videos": 82
  },
  "instagram": {
    "views": 1370000,
    "followers": 1123,
    "likes": 3500,
    "date": "2026-12-29",
    "viewsDate": "2026-12-29"
  },
  "tiktok": {
    "views": 421600,
    "followers": 678,
    "likes": 7700,
    "date": "2026-12-29"
  }
}
const number=n=>n.toLocaleString('ko-KR'),views=n=>Number((n/10000).toFixed(1)).toLocaleString('ko-KR')+'만'
function renderStats(){
 const {youtube:y,instagram:i,tiktok:t}=totals
 $('#combined').textContent=views(y.views+i.views+t.views);$('#highlightTotal').textContent=$('#combined').textContent
 $('#audience').textContent=number(y.followers+i.followers+t.followers)
 all('.socialRow').forEach((el,k)=>{
   const row=[y,i,t][k]
   el.style.setProperty('--ratio',(100*row.views/Math.max(y.views,i.views,t.views))+'%');el.querySelector('strong').textContent=(k?'약 '+views(row.views):number(row.views))+'회'
   el.querySelector('b').textContent=(k?'팔로워 ':row.followers===5000?'2개월 만에 구독자 ':'구독자 ')+number(row.followers)+'명'+(!k&&row.followers===5000?' 달성':'')
   el.querySelector(':scope > span').textContent=Number.isFinite(row.likes)?'좋아요 '+(k===0?'약 ':'')+number(row.likes)+'개':''
 })
 $('.metrics .note').textContent="2026.12.29 운영 기록 기준 · 세 채널 합계 조회수 약 5,882,954회, 좋아요 약 42,008개, 구독자 · 팔로워 6,906명(중복 포함). 유튜브 좋아요는 영상 82개 표시값 합산으로 근사치이며, 단일 영상 최고 62만 회는 12.28 기록 기준입니다."
}
async function refreshStats(){
 try{
 const r=await fetch('metrics.json',{cache:'no-store'})
 if(!r.ok)return
 const data=await r.json()
 for(const [key,v] of Object.entries(totals)){
 const row=data[key]
 if(row&&/^\d{4}-\d{2}-\d{2}$/.test(row.date)&&row.date>=v.date&&Number.isSafeInteger(row.views)&&row.views>=0&&Number.isSafeInteger(row.followers)&&row.followers>=0){const fdate=row.followersDate||row.date;totals[key]={...v,...row,followers:fdate>=(v.followersDate||v.date)?row.followers:v.followers,followersDate:fdate>=(v.followersDate||v.date)?fdate:v.followersDate}}
 }
 renderStats()
 }catch{}
}
renderStats();refreshStats();setInterval(()=>{if(!document.hidden)refreshStats()},3600000)
const popPhotos=Array.from({length:6},(_,i)=>'folio/pop-'+i+'.webp')
$('#screen2').innerHTML='<a href="'+studies[2][6]+'" target="_blank" rel="noopener" aria-label="성수팝 앱 열기"><div class="mobileHome"><div class="phoneViewport"></div></div><small>2026.11.25 기준 · 성수팝 열기 ↗</small></a>'
const previews=all('.mobileHome,.miniPhone')
const sendState=node=>{
 const frame=node.querySelector('iframe')
 if(!frame?.contentWindow||!frame.hasAttribute('src'))return
 const seongsu=frame.dataset.seongsuPreview==='true',card=node.closest('.w0')
 if(seongsu&&!frame.dataset.warmState)return
 const play=!calm&&!document.hidden&&(card?card.classList.contains('is-previewing'):node.dataset.visible==='true')
 if(frame.dataset.portfolioPlay===String(play))return
 frame.dataset.portfolioPlay=String(play)
 frame.contentWindow.postMessage({kind:'portfolio',play},location.origin)
}
function prepareSeongsuFrame(frame){
 if(!frame)return
 frame.setAttribute('scrolling','no')
 try{
  const doc=frame.contentDocument
  if(!doc||!doc.head||doc.URL==='about:blank')return
  let style=doc.getElementById('portfolio-frame-mask')
  if(!style){style=doc.createElement('style');style.id='portfolio-frame-mask';doc.head.append(style)}
  style.textContent='html,body{margin:0!important;overflow:hidden!important;overscroll-behavior:none!important;scrollbar-width:none!important}*{scrollbar-width:none!important}*::-webkit-scrollbar,html::-webkit-scrollbar,body::-webkit-scrollbar{width:0!important;height:0!important;display:none!important}'
 }catch{}
}
function warmSeongsuFrame(frame,node){
 if(frame.dataset.warmState)return
 try{if(frame.contentDocument?.URL==='about:blank')return}catch{}
 prepareSeongsuFrame(frame);fit(node)
 frame.dataset.warmState='ready'
 delete frame.dataset.portfolioPlay
 frame.classList.add('preview-ready')
 sendState(node)
}
function ensureSeongsu(node){
 const well=node.querySelector('.phoneViewport,.miniPhoneScreen')||node
 let frame=well.querySelector('iframe')
 if(!frame){
  frame=document.createElement('iframe')
  frame.width=390;frame.height=820
  frame.title='성수팝 모바일 홈 · 2026.11.25'
  frame.tabIndex=-1
  frame.setAttribute('scrolling','no');frame.dataset.seongsuPreview='true'
  frame.addEventListener('load',()=>warmSeongsuFrame(frame,node))
  frame.src='preview/seongsu-lite.html?v=1'
  well.append(frame);fit(node)
 }else if(frame.dataset.src&&!frame.hasAttribute('src'))frame.src=frame.dataset.src
}
const homeObserver=new IntersectionObserver(items=>items.forEach(({target,isIntersecting})=>{
 target.dataset.visible=String(isIntersecting)
 if(isIntersecting&&(target.matches('.mobileHome')||target.closest('.w0')))ensureSeongsu(target)
 sendState(target)
}))
const seongsuPreloadObserver=new IntersectionObserver(items=>items.forEach(({target,isIntersecting})=>{
 if(!isIntersecting)return
 const node=target.matches('.mobileHome')?target:target.querySelector('.w0 .miniPhone')
 if(node)ensureSeongsu(node)
 seongsuPreloadObserver.unobserve(target)
}),{rootMargin:'1600px 0px'})
previews.forEach(el=>{
 const frame=el.querySelector('iframe')
 if(frame){
  const onLoad=()=>{if(frame.dataset.seongsuPreview)warmSeongsuFrame(frame,el);else{fit(el);delete frame.dataset.portfolioPlay;sendState(el)}}
  frame.addEventListener('load',onLoad)
  if(frame.hasAttribute('src'))onLoad()
 }
 if(el.closest('.w0'))el.closest('.w0').addEventListener('seongsu-card-state',()=>sendState(el))
 if(el.matches('.mobileHome'))seongsuPreloadObserver.observe(el)
 observer.observe(el);homeObserver.observe(el)
})
seongsuPreloadObserver.observe($('#projects'))
document.addEventListener('visibilitychange',()=>previews.forEach(sendState))
let effects
function motionDesign(){
 resetGames();previews.forEach(sendState);syncWorkPreviews()
 if(!window.gsap||!window.ScrollTrigger)return
 gsap.registerPlugin(ScrollTrigger)
 effects?.revert()
 if(calm)return
 effects=gsap.context(()=>{
 gsap.from('.catalog h2',{x:65,opacity:0,duration:.75,scrollTrigger:{trigger:'.catalog',start:'top 86%'}})
 for(const el of all('.remakeInner'))gsap.from(el.children,{y:36,opacity:0,duration:.82,stagger:.13,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 96%',once:true}})
 gsap.from('#channelMetrics .total',{scale:.7,xPercent:-5,opacity:0,transformOrigin:'left',scrollTrigger:{trigger:'#channelMetrics',start:'top 92%',end:'top 28%',scrub:.35}})
 for(const group of all('.studyBody')){
 gsap.from(group.querySelectorAll('.visualPlans'),{y:18,opacity:0,duration:.52,ease:'power2.out',scrollTrigger:{trigger:group,start:'top 94%',once:true}})
 }
 for(const scene of all('.showroom')){
 if(scene.closest('#work.landingJourney'))continue
 gsap.from(scene.querySelectorAll('.choice button'),{x:-28,opacity:0,stagger:.07,duration:.55,scrollTrigger:{trigger:scene,start:'top 88%',once:true}})
 gsap.from(scene.querySelector('.single'),{clipPath:'inset(0 0 92% 0)',duration:.92,ease:'power3.out',scrollTrigger:{trigger:scene.querySelector('.single'),start:'top 92%',once:true}})
 }

 })
 ScrollTrigger.refresh()
}
const brand='<div class="mark">SEONGSU<b>POP</b></div>'
$('#case0 .studyBody').id='popInfo'
$('#case0 .studyHead').insertAdjacentHTML('afterend','<div id="popfilm"><div class="stage"><div class="eyebrow"><span>SEONGSU POP</span><span id="popStep"></span></div><div class="handset">'+brand+'</div><div id="cube" aria-hidden="true">'+popPhotos.map((src,i)=>'<div class="facet" style="background:'+['#16633f','#18492d','#26734b','#145033','#328357','#195532'][i]+'"><img src="'+src+'" alt="">'+brand+'</div>').join('')+'</div><div class="popCaption"></div><a class="skip" href="#popInfo">설계 과정 ↓</a></div></div>')
const film=$('#popfilm'),cube=$('#cube'),faces=all('.facet'),phone=$('.handset')
const stage=film.firstElementChild
stage.insertAdjacentHTML('afterbegin','<div class="floorShadow"></div>')
const ease=x=>x*x*(3-2*x),phase=(x,l,r)=>ease(clamp((x-l)/(r-l)))
const popCaption=stage.querySelector('.popCaption'),popStep=stage.querySelector('#popStep')
const popLabels=['브랜드마다 다른 성수의 풍경','여섯 장의 사진을 한 손으로 돌리면','팝업을 만나는 하나의 큐브','성수의 팝업이, 내 손안으로.']
let popCaptionIndex=-1,popCaptionMotion
function exhibit(){
 const narrow=innerWidth<761
 const r=film.getBoundingClientRect()
 if(!calm&&(r.top>innerHeight||r.bottom<0))return
 const t=calm?1:clamp((progress(film)-.035)/.89),fold=phase(t,.04,.37),logo=phase(t,.44,.62),into=phase(t,.67,.905),finish=phase(t,.86,.975)
 stage.style.setProperty('--sweep',(-155+310*phase(t,.42,.62))+'%')
 stage.querySelector('.floorShadow').style.opacity=fold*(1-into)
 stage.style.backgroundPosition=(30+t*50)+'% 50%'
 const x=fold*(-30+8*logo)*(1-into),y=fold*(-34-270*phase(t,.34,.76)-56*into)
 cube.style.transform='rotateX('+x+'deg) rotateY('+y+'deg) scale('+((.64+.36*fold+.075*Math.sin(phase(t,.29,.5)*Math.PI))*(1-.99*into))+')'
 cube.style.visibility=into>.995?'hidden':'visible'
 faces.forEach((face,i)=>{
 let col=i%3-1,row=i<3?-1:1
 face.style.backfaceVisibility=fold>.98?"hidden":"visible"
 const open=1-fold, ry=[0,90,180,-90,0,0][i],rx=[0,0,0,0,90,-90][i]
 face.style.transform='translate3d('+(col*open*(narrow?109:134))+'%,'+(row*open*(narrow?80:62))+'%,0) rotateZ('+(open*[5,-6,8,-7,4,-4][i])+'deg) rotateX('+(rx*fold)+'deg) rotateY('+(ry*fold)+'deg) translateZ(calc(var(--edge) * '+(.5*fold)+'))'
 face.style.setProperty('--shade',String(.38*fold*(i===4?.02:1-Math.max(0,Math.cos((ry+y+32)*Math.PI/180)))))
 face.firstElementChild.style.opacity=1-logo
 face.lastElementChild.style.opacity=logo
 })
 const rise=phase(t,.61,.79)
 phone.style.transform='rotateY('+(-33*(1-into))+'deg) translateY('+(115*(1-rise))+'%) rotateZ('+(10*(1-rise))+'deg) scale('+(1.15-.15*rise)+')'
 phone.style.opacity=rise
 phone.firstElementChild.style.transform='scale('+(finish*.85)+')'
 const k=t<.22?0:t<.48?1:t<.79?2:3
 if(k!==popCaptionIndex){
  popCaptionIndex=k
  popStep.textContent='0'+(k+1)+' / 04'
  popCaption.textContent=popLabels[k]
  popCaptionMotion?.cancel()
  if(!calm&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   popCaptionMotion=popCaption.animate([{opacity:0,transform:'translate3d(0,14px,0)'},{opacity:1,transform:'translate3d(0,0,0)'}],{duration:440,easing:'cubic-bezier(.22,.8,.25,1)'})
  }
 }else if(calm){popCaptionMotion?.cancel()}
 film.style.setProperty('--run',t*100+'%')
}

const photos=all('.photo'),chapters=all('.words article'),frames=all('.frames img'),links=all('nav a'),story=$('.story'),work=$('.work')
const clamp=x=>Math.max(0,Math.min(1,x)),progress=el=>clamp(-el.getBoundingClientRect().top/Math.max(1,el.offsetHeight-el.firstElementChild.offsetHeight))

// Independent, compositor-driven intro. Distances are measured in screen heights.
const cover=$('.prologue'),aperture=$('.aperture'),sheet=$('.highlightSheet'),field=$('.field')
const renderCover=(()=>{
 const jump=$('.unseal'),lens=$('.lens'),shade=$('.nightWash')
 const controls=all('.folioLabel,.coverTools'),motion=$('#introMotion')
 const tau=2*Math.PI,mix=(a,b,q)=>a+(b-a)*q,wrap=x=>Math.atan2(Math.sin(x),Math.cos(x))
 const fade=(el,n)=>{const v=String(n);if(el.style.opacity!==v)el.style.opacity=v}
 const inert=(el,on)=>{if(el.inert!==on)el.inert=on}
 const visible=(el,on)=>{const v=on?'visible':'hidden';if(el.style.visibility!==v)el.style.visibility=v}
 const shift=(x,y,z=0)=>'translate3d('+x+'px,'+y+'px,'+z+'px)'
 const curve=window.gsap?.parseEase('sine.inOut')||ease
 const smooth=(v,a,b)=>curve(clamp((v-a)/(b-a)))
 const names=['겨울 국내 여행지','니베아 맨 립케어','교촌 치킨','저스트보니 겨울 세일','나랑드사이다','팀홀튼 크리스마스','로지텍 LIFT','한정선 찰떡궁합','메타 AI 글래스','일본 여행 전 꿀팁','스탠리 텀블러','아디다스 데일리룩','Five Guys','코카콜라','카스','쿠팡 숨은 꿀템','다이슨','필립스 전기면도기','겨울 안국 데이트','라운드랩','저스트보니 기모 데님','TENDER 닭가슴살','진짜 초콜릿 고르기','터치스크린 맥북 활용법','모두의 AI 사용법']
 const cards=all('.field img').map((im,i)=>{
   const el=document.createElement('button'),src=im.getAttribute('src')||'',key=im.dataset.k
   el.className='blade';el.type='button';el.setAttribute('aria-label',names[i]+' 확대')
   im.replaceWith(el);el.append(im,im.cloneNode())
   el.onclick=()=>{
     if(!im.naturalWidth)return
     const picture=im.cloneNode()
     picture.className='introFull';picture.alt=names[i]
     $('#title').textContent=names[i];$('#pager').replaceChildren()
     $('#media').replaceChildren(picture);modal.showModal();modal.scrollTop=0
   }
   const aspect=src.startsWith('folio/')?1.25:src.includes('dyson')?1238/2200:src?614/480:key==='five'?.75:key==='b10'?818/460:1
   return {el,im,i,aspect,a:i*tau/25,offset:((i*11)%25+.31)/25,delay:(i*7%25)/25,face:i===12}
 })
 let w=0,h=0,narrow=false,radius=0,unit=0,travel=0,end=0,last=0,raf=0,run=0,target=0,spin=0,clock=0
 let previousCalm=null,wheelMode=false,gridMode=false,playing=false,needsSize=true,layerEnd=false
 function layout(){
   stopFlight()
   w=aperture.clientWidth;h=aperture.clientHeight;narrow=w<=h
   radius=Math.min(w*(narrow?.36:.223),h*.343)
   unit=narrow?Math.min(h*.16,w*.23):Math.min(h*.183,w*.14)
   lens.style.perspective=radius*5.3+'px'
   const columns=w<600?2:w<920?3:w<1180?4:w<1840?5:6
   const gap=Math.round(Math.max(8,Math.min(w,h)*.016)),margin=Math.max(gap,Math.round(w*.026))
   const cell=Math.floor((w-margin*2-(columns-1)*gap)/columns),bottom=Array(columns).fill(0)
   // Size once at each breakpoint. Keep the native artwork ratio even in the stack.
   for(const c of cards){
     if(c.im.naturalWidth)c.aspect=c.im.naturalHeight/c.im.naturalWidth
     const col=bottom.indexOf(Math.min(...bottom))
     c.thumb=null;c.width=cell;c.height=Math.round(cell*c.aspect)
     c.x=(col-(columns-1)*.5)*(cell+gap)
     c.y=bottom[col]+gap+c.height/2-h/2
     bottom[col]+=c.height+gap
     c.el.style.cssText='width:'+cell+'px;height:'+c.height+'px;margin-left:'+(-cell/2)+'px;margin-top:'+(-c.height/2)+'px;border-radius:'+Math.max(4,cell*.035)+'px'
     c.flying=unit/Math.max(cell,c.height*.87)
     c.onWheel=Math.min(radius*.578/cell,radius*.745/c.height)
     c.stacked=Math.min(w*(narrow?.57:.29)/cell,h*.32/c.height)
   }
   const overflow=Math.max(0,Math.max(...bottom)+gap-h)
   travel=overflow/h
   const total=(6.84+travel)*h
   cover.style.height=calm?'100svh':(total+h)+'px'
   end=calm?0:total
   field.style.transform="none";wheelMode=false;gridMode=false;needsSize=false
 }
 function place(el,x,y,z,s,rx,ry,rz){
   el.style.transform=shift(x,y,z)+' rotateX('+rx+'rad) rotateY('+ry+'rad) rotateZ('+rz+'rad) scale('+s+')'
 }

 // Draw the idle loop on one layer, using small, reusable copies of the original artwork.
 const idle=document.createElement('canvas'),ctx=idle.getContext('2d',{alpha:false})
 idle.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none'
 idle.hidden=true;lens.after(idle)
 let density=1
 function flight(c,p){
   const {i,a}=c,theta=a+.16*Math.sin(i*29+p*2)
   const reach=(.565*Math.exp(1.09*p)-.34)*Math.min(h,w*.75)
   const x=Math.sin(theta)*reach,y=Math.cos(theta)*reach*(narrow?Math.min(1.7,h/w):1)
   const rx=.46*Math.sin(i*3+p*3),ry=.62*Math.cos(i*7-p*3),rz=.84*Math.sin(i*11+p*1.7)
   const scale=c.flying*(.74+.55*p)
   const opacity=phase(p,0,.11)*(1-phase(p,.92,1))
   return {x,y,rx,ry,rz,scale,opacity}
 }
 function paintFlight(dt){
   if(idle.hidden){
     density=Math.min(devicePixelRatio,1.5,Math.sqrt(2750000/(w*h)))
     idle.width=Math.ceil(w*density);idle.height=Math.ceil(h*density)
     idle.hidden=false;visible(lens,false)
   }
   clock=(clock+dt/9.45)%1
   ctx.setTransform(density,0,0,density,0,0);ctx.globalAlpha=1
   ctx.fillStyle='#f6f7f9';ctx.fillRect(0,0,w,h)
   for(const c of cards){
     if(!c.im.naturalWidth)continue
     if(!c.thumb){
       const thumb=c.thumb=document.createElement('canvas')
       thumb.width=Math.ceil(1.4*density*c.width*c.flying)
       thumb.height=Math.round(thumb.width*c.aspect)
       const g=thumb.getContext('2d')
       if(g.roundRect){g.roundRect(0,0,thumb.width,thumb.height,thumb.width*.036);g.clip()}
       g.imageSmoothingQuality='high'
       g.drawImage(c.im,0,0,thumb.width,thumb.height)
     }
     const {x,y,rx,ry,rz,scale,opacity}=flight(c,(c.offset+clock)%1)
     if(!opacity||Math.abs(x)>w/2+unit||Math.abs(y)>h/2+unit)continue
     const sx=Math.cos(ry),sy=Math.cos(rx),shear=Math.sin(rx)*Math.sin(ry),co=Math.cos(rz),si=Math.sin(rz)
     ctx.globalAlpha=opacity
     ctx.setTransform(density*sx*co,density*(sy*si+shear*co),-density*sx*si,density*(sy*co-shear*si),density*(x+w/2),density*(y+h/2))
     const cw=c.width*scale,ch=c.height*scale
     ctx.drawImage(c.thumb,-cw/2,-ch/2,cw,ch)
   }
 }
 function stopFlight(){if(!idle.hidden){idle.hidden=true;visible(lens,true)}}
 function pose(t,dt){
   if(t<=.08&&!idle.hidden&&!calm){paintFlight(dt);return}
   const flat=t<=.08&&!calm&&ctx

   const gather=smooth(t,.08,.94),spread=clamp((t-1.77)/1.46)
   const u=t-travel,fold=smooth(u,3.53,4.42),flip=smooth(u,4.58,5.1)
   const zoom=smooth(u,5.04,6.56)
   const pitch=.34+.035*Math.sin(t*1.85)
   const offset=h*-.018
   const displacement=clamp((t-3.38)/Math.max(.001,travel))*travel*h
   const reading=t>=3.23&&u<=3.53
   const rotating=t>=.94&&t<=1.77
   const form=phase(t,.02,.21)
   const controlsOn=1-phase(t,.08,.29)
   for(const el of controls){fade(el,controlsOn);inert(el,t>.245)}
   fade(jump,1-form);inert(jump,t>.16)
   inert(field,!reading)

   if(flat){field.style.transform="none";gridMode=wheelMode=false;visible(sheet,false);layerEnd=false;fade(shade,0);paintFlight(dt);return}
   stopFlight()
   if(rotating)spin=(spin+dt*.25)%tau
   const angle=spin+smooth(t,.91,1.77)*3.82
   const bg=phase(u,3.63,4.35)
   fade(shade,bg)
   const showingBio=flip>=.5
   if(showingBio!==layerEnd){layerEnd=showingBio;visible(sheet,showingBio);visible(lens,!showingBio)}
   if(showingBio){
     const start=w<h?.49:.34
     const scale=start+(1-start)*zoom
     sheet.style.transform='perspective(1900px) rotateY('+(180*(flip-1))+'deg) scale('+scale+')'
     return
   }
   if(rotating){
     // During the sustained rotation all 25 cards share just one moving transform.
     field.style.transform=shift(0,offset)+' rotateX('+(-pitch)+'rad) rotateY('+angle+'rad)'
     if(!wheelMode){
       cards.forEach(c=>{c.el.style.opacity='1';c.el.style.transform='rotateY('+c.a+'rad) translateZ('+(radius*.702)+'px) rotateY(90deg) scale('+c.onWheel+')'})
     }
     wheelMode=true;gridMode=false;return
   }
   if(reading){
     field.style.transform=shift(0,-displacement)
     if(!gridMode)cards.forEach(c=>{c.el.style.opacity='1';c.el.style.transform=shift(c.x,c.y)})
     gridMode=true;wheelMode=false;return
   }
   if(gridMode||wheelMode)field.style.transform='none'
   gridMode=wheelMode=false
   const d=radius*.702
   for(const c of cards){
     const {i,el,a,delay}=c
     if(u>3.53){
       const k=phase(fold,.135*delay,.84+.16*delay)
       const order=c.face?0:1+(i*11%25)
       const s=mix(1,c.stacked*(1-order*.003),k)
       const z=-order*1.14*k
       const x=mix(c.x,(i%5-2)*w*.002*k,k)+Math.sin(k*Math.PI)*c.x*.1
       const y=mix(c.y-travel*h,c.face?0:order*h*.00086,k)
       fade(el,c.face?1:1-phase(u,4.4,4.68))
       place(el,c.face?c.x*(1-k):x,y,z,s,0,c.face?Math.PI*flip:0,c.face?0:Math.sin(i*12)*.067*k)
       continue
     }
     const b=a+angle,depth=Math.cos(b)*d
     const x1=Math.sin(b)*d,y1=depth*Math.sin(pitch)+offset,z1=depth*Math.cos(pitch)
     if(t<.94){
       const k=phase(gather,delay*.056,.93+delay*.07)
       const {x,y,rx,ry,rz,scale,opacity}=flight(c,(c.offset+clock)%1)
       fade(el,mix(opacity,1,k))
       place(el,mix(x,x1,k),mix(y,y1,k),z1*k,mix(scale,c.onWheel,k),
         mix(rx,-pitch,k),mix(ry,wrap(a+spin+Math.PI/2)+angle-spin,k),rz*(1-k))
     }else{
       const q=phase(spread*29-i,0,5),arc=Math.sin(Math.PI*q)
       const x=mix(x1,c.x,q)+arc*Math.sin(b)*radius*.42
       const y=mix(y1,c.y,q)+arc*Math.sin(i*4)*radius*.28
       fade(el,1)
       place(el,x,y,z1*(1-q)+arc*radius*.18,mix(c.onWheel,1,q),-pitch*(1-q),
         (wrap(a+spin+3.82+Math.PI/2)+angle-spin-3.82)*(1-q),arc*.22*Math.sin(i*22))
     }
   }
 }
 function frame(now){
   raf=0
   if(!playing||document.hidden)return
   const dt=Math.max(0,Math.min(.064,(now-last)*.001))
   last=now
   // Frame-rate independent easing. Limit lag so a trackpad flick still reaches its destination.
   const error=target-run
   run=Math.abs(error)<.00018?target:target-Math.max(-.31,Math.min(.31,error))*Math.exp(-dt/.088)
   pose(run,dt)
   if(!calm&&(run!==target||run<=.08||run>=.94&&run<=1.77))raf=requestAnimationFrame(frame)
 }
 function update(){
   const resized=needsSize||previousCalm!==calm||w!==aperture.clientWidth||h!==aperture.clientHeight
   previousCalm=calm;if(resized)layout()
   const y=Math.max(0,scrollY)
   const active=calm?y<h-64:y<end-.75
   if(motion.textContent!==$('#motion').textContent)motion.textContent=$('#motion').textContent
   if(!active){
     if(playing||resized){
       stopFlight();playing=false;cancelAnimationFrame(raf);raf=0
       document.body.classList.remove('inCover')
       sheet.style.removeProperty('transform');sheet.style.removeProperty('visibility')
       visible(lens,true);layerEnd=false
     }
     return false
   }
   target=calm?0:y/h
   if(!playing||resized||calm||target>=6.77+travel||target===0&&run>1){
     document.body.classList.add('inCover')
     playing=true;run=target
     layerEnd=!(run>=travel+4.84)
     if(calm){sheet.style.removeProperty('transform');visible(sheet,true);visible(lens,true);layerEnd=false}
     pose(run,0)
   }
   if(!raf&&!calm){last=performance.now();raf=requestAnimationFrame(frame)}
   return !calm
 }
 jump.onclick=()=>calm?$('#results').scrollIntoView():scrollTo({top:h*1.055,behavior:'smooth'})

 addEventListener('resize',()=>{needsSize=true})
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()})
 motion.onclick=()=>{needsSize=true;$('#motion').click()}
 return update
})()
function draw(){
 if(renderCover())return
 collections()
 exhibit()
 landingScroll()
 gameScroll()

 const s=calm?0:clamp((progress(story)-.09)/.82)*2
 story.style.setProperty("--chapter",s*50+"%")
 frames.forEach((el,i)=>{el.style.clipPath='inset('+(i?100*(1-clamp((s-i+.8)/.6)):0)+'% 0 0 0)';el.style.transform='scale('+(1+.025*clamp(s-i))+')'})
 chapters.forEach((el,i)=>{let delta=i-s,visible=calm||Math.round(s)===i;el.inert=!visible;el.style.opacity=calm?1:clamp((.64-Math.abs(delta))*3);el.style.transform='translateY('+(calm?0:delta*65)+'px)'})
 document.documentElement.style.setProperty('--progress',100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+'%')
 links.forEach(x=>{let r=$(x.hash).getBoundingClientRect();x.classList.toggle('active',r.top<160&&(r.bottom>160||x.hash==='#projects'&&host.getBoundingClientRect().bottom>160))})
}
let scheduled=false
function refresh(){if(!scheduled){scheduled=true;requestAnimationFrame(()=>{scheduled=false;draw()})}}
function mode(){document.body.classList.toggle('calm',calm);document.documentElement.style.scrollBehavior=calm?'auto':'smooth';$('#motion').textContent=calm?'모션 켜기':'모션 끄기';draw();motionDesign()}
$('#motion').onclick=()=>{let el=all('main section').find(x=>x===cover?document.body.classList.contains('inCover'):x.getBoundingClientRect().bottom>100);calm=!calm;mode();if(el)(el===sheet?$('#results'):el).scrollIntoView({behavior:'instant'})}
// Complete the first rendered scene synchronously before revealing the initialized page.
const bootRoot=document.documentElement,bootAtTop=bootRoot.classList.contains('bootAtTop')
try{
 if(bootAtTop)scrollTo({top:0,behavior:'instant'})
 mode()
 if(location.hash&&location.hash!=='#top'){
   let entry;try{entry=document.getElementById(decodeURIComponent(location.hash.slice(1)))}catch{}
   if(entry){entry.scrollIntoView({behavior:'instant'});draw()}
 }
}finally{
 bootRoot.classList.remove('portfolioBoot','bootHome','bootAtTop')
 if(bootAtTop&&document.readyState!=='complete')addEventListener('load',()=>requestAnimationFrame(()=>{history.scrollRestoration='auto'}),{once:true})
 else history.scrollRestoration='auto'
}
addEventListener('scroll',refresh,{passive:true});addEventListener('resize',refresh);addEventListener('pageshow',refresh)
for(let i of [0,1,2])fetch('covers'+i+'.json').then(r=>r.json()).then(data=>{Object.assign(covers,data);hydrate()}).catch(async()=>{Object.assign(covers,await(full??=resources()));hydrate()})

if(/^#case[0-6]$/.test(location.hash)) {
 const entry=location.hash
 const alignEntry=()=>{if(location.hash===entry&&scrollY<2)$(entry)?.scrollIntoView({behavior:'instant'})}
 addEventListener('load',alignEntry,{once:true})
 requestAnimationFrame(alignEntry)
}


$('#copyMail').onclick=async()=>{const b=$('#copyMail'),note=b.querySelector('small');try{await navigator.clipboard.writeText('tpwls4146@naver.com');note.textContent='복사했어요!';setTimeout(()=>note.textContent='클릭하면 복사돼요',2500)}catch{location.href='mailto:tpwls4146@naver.com'}}

