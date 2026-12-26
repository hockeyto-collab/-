import {writeFileSync} from 'node:fs'
const home='https://carebridge.hockeychoi.chatgpt.site/'
const service='https://senior-projects.hockeychoi.chatgpt.site'
const portal=home+'portal'
const logo='<img src="wordmark.png" alt="케어브릿지" width="2197" height="716">'
const icons={
 company:'<path d="M4 21V4l10-2v19M14 8h6v13M2 21h20M8 7h2M8 11h2M8 15h2M17 12h.1M17 16h.1"/>',
 areas:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
 box:'<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10M7.5 4.5 16.5 9.5v4"/>',
 guide:'<rect x="2" y="4" width="20" height="16" rx="3"/><circle cx="8.5" cy="10.5" r="2.3"/><path d="M5 16c.8-3.8 6.2-3.8 7 0M15 10h4M15 14h3"/>',
 share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.7 10.5 6.6-4M8.7 13.5l6.6 4"/>',
 user:'<circle cx="12" cy="7" r="4"/><path d="M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2"/>',
 bag:'<path d="M3.5 7.5h17l1 12a1.4 1.4 0 0 1-1.5 1.5H4a1.4 1.4 0 0 1-1.5-1.5z"/><path d="M8 10V6a4 4 0 0 1 8 0v4"/><path d="m9.5 15 1.8 1.8L15 13.1" class="accent"/>',
 quote:'<path d="M14.5 2H5A1.5 1.5 0 0 0 3.5 3.5v17A1.5 1.5 0 0 0 5 22h14a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 2v6h6M7.5 8h2.7M7.5 12.5h9M7.5 17h5"/><path class="accent" d="m15 17.4 1.3 1.3 2.1-2.5"/>',
 pay:'<path d="M19 8V5a2 2 0 0 0-2.5-2L4 5.5a2 2 0 0 0-1.5 2V19A2 2 0 0 0 4.5 21H19a2 2 0 0 0 2-2V9a1.5 1.5 0 0 0-1.5-1.5h-15a1.9 1.9 0 0 1-1.8-1"/><path class="accent" d="M21 12h-5a2.5 2.5 0 0 0 0 5h5z"/><path d="M16.5 14.5h.1"/>',
 lock:'<path d="M6 10V7a6 6 0 0 1 12 0v3"/><rect x="3" y="10" width="18" height="12" rx="2.5"/><path d="M12 15v2"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
 link:'<path d="M11 6.5 14 3.6a4.6 4.6 0 0 1 6.4 6.5l-4 4a4.6 4.6 0 0 1-6.5 0M13 17.5 10 20.4a4.6 4.6 0 0 1-6.4-6.5l4-4a4.6 4.6 0 0 1 6.5 0"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h1"/>',
 search:'<circle cx="10" cy="10" r="7.5"/><path d="m16 16 5.5 5.5"/>'
}
const icon = name=>`<svg class="ic" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65">${icons[name]}</svg>`
const staff=service+'/?project=care'
const areas=[
 ['아파트 생활 케어','아파트아이의 아파트케어를 통해 에어컨 청소를 제공합니다. 방문 일정과 작업 범위를 조율하고, 현장 매니저 교육부터 작업 후 문의까지 맡습니다.'],
 ['플랫폼 운영 지원','온라인으로 접수한 서비스가 약속한 시간에 이루어지도록 지역별 전문 인력을 배정합니다. 파트너와 함께 작업 품질을 점검하고 고객의 의견을 반영합니다.'],
 ['사업장 시설관리 · IFM','모바일테크를 통해 사업장의 점검·보수 수요를 파악합니다. 시설별 전문업체와 일정을 조율하고 작업 결과를 확인합니다.'],
 ['현장 인력 양성','시니어를 비롯한 현장 인력이 경험을 살려 일할 수 있도록 업무 절차와 점검 기준을 교육하고, 각자의 전문성에 맞는 현장과 연결합니다.'],
 ['세정 제품','에어컨과 생활 공간을 관리하면서 파악한 오염 유형과 작업 환경을 바탕으로 현장과 가정에서 쓸 수 있는 세정 제품을 개발합니다.'],
 ['MRO 구매대행 · 대납','사업장에 필요한 소모품과 유지보수 자재의 규격과 가격을 비교합니다. 회원사가 견적을 승인하면 발주와 납품을 진행하고, 별도로 맡긴 대금은 입금과 지급 내역을 구분해 관리합니다.']
]
const actions=[
 ['bag','MRO 구매 요청','품목과 수량 등록 · 납품 조회','requests'],
 ['quote','견적 확인','견적서 검토 · 수정 요청 · 승인','quotes'],
 ['pay','대납 현황','입금액 · 지급액 · 보관 잔액','advances']
]
const steps=[
 ['구매 요청','어떤 물품이 필요한가요?','사업장을 선택하고 품목명, 규격, 수량과 희망 납기를 입력합니다. 제품 사진이나 상품 링크를 함께 등록할 수 있습니다.','requests','구매 요청 열기'],
 ['견적 확인','금액과 조건이 맞나요?','케어브릿지가 보낸 견적서에서 단가와 수량, 부가세, 납기와 유효기간을 확인합니다. 조건이 다르면 수정 의견을 남깁니다.','quotes','견적서 확인하기'],
 ['승인·발주','승인한 견적으로 발주했나요?','회원사가 견적을 승인하면 케어브릿지가 해당 조건으로 구매합니다. 구매 요청번호로 확정 여부와 진행 상태를 확인합니다.','requests','발주 상태 확인하기'],
 ['배송·납품','요청한 물품이 도착했나요?','사업장별로 배송 중인 건과 납품을 마친 건을 구분합니다. 받은 물품과 수량을 대조하고 차이가 있으면 담당자에게 알려주세요.','requests','납품 현황 열기'],
 ['정산·대납','남은 금액은 얼마인가요?','구매 내역은 요청 건별로 정산합니다. 대납은 별도 장부에서 요청액과 입금액, 지급액, 보관 잔액을 확인할 수 있습니다.','advances','대납 현황 확인하기']
]
const nofollow='target="_top" rel="nofollow noreferrer"'
const roleLinks='<a class="primary" '+nofollow+' href="'+portal+'">'+icon('user')+'회원사 전용 프로그램</a><a class="secondary" '+nofollow+' href="'+staff+'">'+icon('lock')+'임직원 프로그램</a>'
const quick='<nav class="shortcuts" aria-label="회원사 MRO 바로가기"><div class="wrap quick">'+actions.map(([ic,title,sub,view])=>'<a '+nofollow+' href="'+portal+'?view='+view+'">'+icon(ic)+'<div><strong>'+title+'</strong><p>'+sub+'</p></div></a>').join('')+'</div></nav>'
const flow=`<section class="flow wrap" id="mro">
<div class="flow-title"><div><p class="label">MRO</p><h2>구매대행과 대납 관리</h2></div><a class="line-link" ${nofollow} href="${portal}?view=search">${icon('search')}구매할 상품 찾기</a></div>
<div class="track" role="group" aria-label="구매 진행 단계">${steps.map(([label],i)=>`<button data-index="${i}" aria-controls="step-${i}" aria-pressed="${!i}">${label}</button>`).join('')}</div>
${steps.map(([,title,description,view,link],i)=>`<div class="step" id="step-${i}" ${i?'hidden':''}><div><h3>${title}</h3><p>${description}</p></div><a class="secondary" ${nofollow} href="${portal}?view=${view}">${link}</a></div>`).join('')}
</section>`
const register=`<section id="register"><div class="wrap reg">
<div><p class="label">MEMBERSHIP</p><h2>회원사 등록 안내</h2></div>
<div><h3>담당자 계정을 사업장에 연결해 주세요.</h3><p>회사명, 사업장명, 담당자 이름과 ChatGPT 로그인 이메일을 기존 케어브릿지 담당자에게 알려주세요. 권한 등록 후 같은 계정으로 로그인하면 해당 사업장의 내역을 볼 수 있습니다.</p>
<div class="template"><p id="request-text">케어브릿지 회원사 등록을 요청합니다.<br>회사명 [　]　사업장명 [　]<br>담당자 이름 [　]　로그인 이메일 [　]</p>
<button type="button" data-copy="template">${icon('copy')}문구 복사</button></div>
<p>등록할 때 비밀번호나 계좌번호를 보내지 마세요.</p></div></div></section>`
function page(member){
 const path=member?'portal':''
 const index=member?'./':''
 const title=member?'케어브릿지 | 회원사 전용 프로그램':'케어브릿지 공식 홈페이지'
 const thumb=home+'carebridge-share-20261226.jpg'
 const navItems=[['company','회사소개',index+'#about'],['areas','사업영역',index+'#services'],['box','MRO 구매대행','#mro'],['guide','회원사 안내',portal]]
 const nav=navItems.map(([ic,text,url],i)=>`<a href="${url}" ${member&&i===3?'aria-current="page"':''}><span class="app-icon">${icon(ic)}</span><span>${text}</span></a>`).join('')
 const description=member?'MRO 구매 요청부터 견적 승인, 납품과 대납 현황까지 사업장별로 확인하세요.':'생활 케어와 사업장 시설관리, MRO 구매대행을 소개합니다. 회원사와 임직원 전용 프로그램을 이용하세요.'
 const head=`<!doctype html>
<html lang="ko"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${title}</title><meta name="description" content="${description}"><meta name="referrer" content="strict-origin">
<meta name="theme-color" content="#ffffff"><meta property="og:locale" content="ko_KR"><meta property="og:type" content="website">
<meta property="og:site_name" content="케어브릿지"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}">
<meta property="og:url" content="${home}${path}">
<meta property="og:image" content="${thumb}"><meta property="og:image:secure_url" content="${thumb}">
<meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="케어브릿지 로고와 파란 유리 고리">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${title}"><meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="${thumb}"><meta name="twitter:image:alt" content="케어브릿지 공식 홈페이지">
<link rel="canonical" href="${home}${path}"><link rel="icon" href="mark.svg">
<link rel="preload" href="PretendardVariable.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="main.css"><script defer src="app.js"></script>${member?'<script defer src="invitation.js"></script>':''}
</head><body><a class="skip" href="#main">본문 바로가기</a>
<header><div class="wrap top">
<a class="brand" href="./" aria-label="케어브릿지 홈">${logo}</a>
<nav id="nav" aria-label="주 메뉴">${nav}</nav>
<div class="top-tools"><a href="${staff}" ${nofollow} class="staff-link">임직원 로그인</a><a class="login" href="${portal}" ${nofollow}>${icon('user')}회원사 로그인</a><button type="button" class="share-button" data-home-share data-page="${member?'member':'company'}" aria-label="${member?'케어브릿지 회원사 안내장 공유':'케어브릿지 홈페이지 공유'}" title="${member?'회원사 안내장 공유':'링크 공유'}">${icon('share')}</button></div>
</div></header><main id="main"><nav class="mobile-apps" aria-label="주요 메뉴">${nav}</nav>`
 const company=`<section class="hero">
 <picture aria-hidden="true"><img src="bridge.webp" fetchpriority="high" alt="" width="1672" height="941"></picture>
 <div class="wrap"><div class="hero-copy">
 <h1 lang="en"><span>Find</span> the value.<br><span>Care</span> for the value.<br><span>Bridge</span> the values.</h1>
 <p>케어브릿지는 생활과 사업장에 필요한 서비스를 <br>현장의 전문가와 연결합니다.</p>
 <div class="hero-actions">${roleLinks}</div>
 </div></div></section>
 ${quick}
 <section class="wrap intro" id="about"><div><p class="label">ABOUT CAREBRIDGE</p><h2>공간과 일상을 돌보고,<br>사람과 일을 잇습니다.</h2>
 <p>아파트에서 에어컨 청소를 신청한 입주민에게는 약속한 시간에 도착할 매니저가 필요합니다. 사업장 관리자에게는 설비를 점검할 기술자와 규격에 맞는 자재가 필요합니다.</p>
 <p>케어브릿지는 서비스 접수부터 인력 배정, 물품 조달, 작업 확인과 사후관리까지 현장의 일을 맡습니다.</p></div>
 <img src="hero.webp" width="1672" height="941" loading="lazy" alt="사업장에서 작업 내용을 확인하는 현장 담당자"></section>
 <section class="wrap areas" id="services"><img src="facility.webp" width="1448" height="1086" loading="lazy" alt="사업장의 설비를 함께 점검하는 모습">
 <div><p class="label">SERVICES</p><h2>사업영역</h2>
 ${areas.map(([a,b],i)=>`<details name="area" ${!i?'open':''}><summary>${a}</summary><p>${b}</p></details>`).join('')}</div></section>
 ${flow}
 <section class="entry"><div class="wrap entry-in"><div><h2>회원사와 임직원 업무</h2><p>회원사는 구매·대납 내역을, 임직원은 CB 통합시스템과 자료실을 이용할 수 있습니다.</p></div>
 <div class="hero-actions">${roleLinks}</div></div></section>`
 const memberHome=`<section class="welcome"><div class="wrap welcome-in"><div>
 <p class="label">CAREBRIDGE MRO</p><h1>회원사 전용 프로그램</h1><p>구매 요청, 견적 승인, 납품과 대납 현황을 확인하세요.</p>
 <div class="member-share">
 <a data-share-pdf href="${home}carebridge-member.pdf" target="_blank" rel="noopener noreferrer" class="invite"><img src="carebridge-share-20261226.jpg" width="1200" height="630" alt=""><span><strong>회원사 안내장 공유</strong><small>로그인 버튼이 담긴 PDF</small></span>${icon('share')}</a>
 <div class="portal-address"><a class="thumbnail-share" data-share-thumbnail href="${home}carebridge-thumbnail.pdf" target="_blank" rel="noopener noreferrer">${icon('share')}썸네일 공유</a><button type="button" data-copy="portal">${icon('copy')}링크 복사</button><button type="button" data-member-share>${icon('link')}링크 공유</button></div></div></div>
 <div class="login-info" id="login"><a class="primary" href="${portal}" ${nofollow}>${icon('lock')}회원사 로그인</a><p>공식 페이지에서 회원사 비밀번호를 입력해 주세요.</p><a class="line-link" href="#register">담당자 등록 안내</a></div>

</div></section>
 ${quick}${flow}${register}
 <section class="wrap internal"><div><h2>임직원 프로그램</h2><p>기존 비밀번호로 CB 통합시스템과 청소관리 자료실을 엽니다.</p></div>
 <a href="${staff}" class="secondary" ${nofollow}>${icon('lock')}임직원 로그인</a></section>`
 const end=`</main><footer><div class="wrap">
 <div class="foot-main"><div><strong>주식회사 케어브릿지</strong><p>대표이사 한제희 <span class="div"></span> 사업자등록번호 338-86-03982</p><p>경기도 성남시 분당구 산운로208번길 8</p></div>
 <div class="foot-links"><a href="${portal}#register">회원사 등록 안내</a><button type="button" data-copy="home">${icon('link')}홈페이지 주소 복사</button><a href="${staff}" ${nofollow}>임직원 프로그램</a></div></div>
 <div class="copy">© Carebridge Co., Ltd. All rights reserved.</div></div></footer>
 <div class="toast" role="status" aria-live="polite"></div>
 <dialog id="fallback"><h2>복사할 내용</h2><textarea readonly aria-label="복사할 내용"></textarea><button type="button" class="close primary">닫기</button></dialog>
 </body></html>`
 return head+(member?memberHome:company)+end
}
for(const file of ['index','portal'])writeFileSync('./'+file+'.html',page(file==='portal'))
