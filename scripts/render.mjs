import {writeFileSync} from 'node:fs'
const home='https://carebridge.hockeychoi.chatgpt.site/'
const service='https://senior-projects.hockeychoi.chatgpt.site'
const portal=service+'/care/portal'
const logo='<img src="carebridge.png" alt="케어브릿지" width="668" height="287">'
const icons={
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
const services=[
 ['사업장 시설관리','건물별로 필요한 점검과 보수 작업을 파악합니다. 현장에 맞는 전문업체를 배정하고 일정 조율부터 작업 결과 확인까지 맡습니다.'],
 ['아파트 생활 서비스','에어컨 청소 등 입주민이 신청한 서비스에 맞춰 기사를 배정합니다. 방문 일정과 작업 범위를 미리 안내하고 작업 후 문의까지 담당합니다.'],
 ['MRO 구매대행','사업장에 필요한 소모품과 유지보수 자재를 조달합니다. 규격과 수량을 확인한 뒤 견적을 제시하고, 고객사 승인에 맞춰 발주와 납품을 관리합니다.'],
 ['대납 관리','고객사가 맡긴 대금과 거래처에 지급한 금액을 건별로 기록합니다. 고객사 담당자도 같은 장부에서 지급 예정일과 남은 금액을 확인할 수 있습니다.']
]
const actions=[
 ['bag','MRO 구매 요청','품목 등록과 진행 현황','requests','사업장을 선택하고 품명, 규격, 수량과 희망 납기를 알려주세요. 요청번호로 진행 상황을 확인할 수 있습니다.','구매 요청 열기'],
 ['quote','견적 확인','견적서 검토와 승인','quotes','견적서에서 품목별 단가, 부가세, 총액과 납기를 검토하세요. 조건이 다르면 수정 의견을 남길 수 있습니다.','견적서 열기'],
 ['pay','대납 현황','입금·지급 내역과 잔액','advances','대납 건별로 요청액, 실제 입금액과 지급액을 대조하세요. 일부만 지급한 건은 잔액과 지급 예정일을 함께 확인할 수 있습니다.','대납 내역 열기']
]
const faqs=[
 ['고객사 비밀번호로 어떤 업무를 볼 수 있나요?','케어브릿지에서 안내한 비밀번호를 입력하면 고객사 업무 메뉴가 열립니다. 사업장별 견적과 대납 내역은 등록한 담당자의 ChatGPT 계정으로 본인을 확인한 뒤 볼 수 있습니다.'],
 ['고객사 계정은 어떻게 등록하나요?',`기존에 연락하던 케어브릿지 담당자에게 회사명과 사업장명, 담당자 이름, 로그인에 사용할 이메일을 알려주세요. 담당자가 권한을 등록한 뒤 같은 이메일의 ChatGPT 계정으로 로그인합니다. <a href="portal.html#register">등록 요청 문구 보기</a>`],
 ['로그인했는데 사업장이 보이지 않습니다.','등록된 이메일과 로그인한 계정이 일치하는지 확인해 주세요. 맞는 계정이라면 케어브릿지 담당자에게 해당 사업장의 조회 권한을 요청하세요.'],
 ['견적을 받은 뒤 어떤 내용을 확인해야 하나요?','요청번호와 사업장명을 먼저 확인하고, 품목별 규격과 수량, 부가세를 포함한 총액, 납기와 유효기간을 살펴보세요. 조건을 바꿔야 한다면 승인 전에 수정 의견을 남겨주세요.'],
 ['보관 잔액과 미지급액은 어떻게 다른가요?','보관 잔액은 케어브릿지가 실제로 받은 금액 중 아직 지급하지 않은 금액입니다. 미지급액은 대납 요청액에서 지급액을 뺀 금액으로, 아직 입금되지 않은 금액도 포함합니다.'],
 ['입금했는데 대납 현황에 언제 반영되나요?','케어브릿지 담당자가 입금 또는 지급 사실을 확인하고 장부에 기록하면 조회할 수 있습니다. 은행 거래는 자동으로 반영되지 않습니다. 차이가 있으면 대납 요청번호와 거래일을 담당자에게 알려주세요.']
]
const details=(arr,group,open=false)=>arr.map(([q,a],i)=>`<details name="${group}" ${!i&&open?'open':''}><summary>${q}<span class="plus" aria-hidden="true"></span></summary><p>${a}</p></details>`).join('')
function page(isPortal){
 const path=isPortal?'portal':''
 const index=isPortal?'./':''
 const title=isPortal?'고객사 포털 | 케어브릿지':'케어브릿지 | 시설관리와 MRO 구매대행'
 const desc=isPortal?'사업장별 구매 요청, 견적 승인과 대납 내역을 확인하세요.':'케어브릿지는 사업장 시설관리와 아파트 생활 서비스, MRO 구매대행과 대납 관리를 지원합니다.'
 const top=`<!doctype html>
<html lang="ko"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${title}</title><meta name="description" content="${desc}">
<meta name="referrer" content="${isPortal?'strict-origin-when-cross-origin':'no-referrer'}"><meta name="theme-color" content="#ffffff">
<meta property="og:locale" content="ko_KR"><meta property="og:type" content="website">
<meta property="og:site_name" content="케어브릿지"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}">
<meta property="og:image" content="${home}hero.webp"><meta property="og:image:width" content="1672"><meta property="og:image:height" content="941"><meta property="og:url" content="${home}${path}">
<link rel="canonical" href="${home}${path}"><link rel="icon" href="mark.svg">
<link rel="preload" href="PretendardVariable.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="main.css"><script defer src="app.js"></script>
</head><body>
<a class="skip" href="#main">본문 바로가기</a>
<header><div class="wrap top"><a href="./" class="brand" aria-label="케어브릿지 홈">${logo}</a>
<nav id="nav" aria-label="주 메뉴"><a href="${index}#about">회사소개</a><a href="${index}#services">사업영역</a><a href="portal.html" ${isPortal?'aria-current="page"':''}>고객사 포털</a><a href="${index}#help">이용안내</a></nav>
<div class="top-tools"><a href="${portal}" class="login">${icon('user')}고객사 로그인</a><button class="burger" type="button" aria-controls="nav" aria-expanded="false" aria-label="메뉴 열기">${icon('menu')}</button></div>
</div></header>`
 const footer=`<footer><div class="wrap"><div class="foot-main"><div><strong>주식회사 케어브릿지</strong><p>대표이사 한제희 <span class="div"></span> 사업자등록번호 338-86-03982</p><p>경기도 성남시 분당구 산운로208번길 8</p></div>
 <div class="foot-links"><a href="portal.html#register">고객사 등록 안내</a><button type="button" data-copy="address">${icon('link')}포털 주소 복사</button><button type="button" data-staff>${icon('lock')}임직원 전용</button></div></div>
 <div class="copy">© Carebridge Co., Ltd. All rights reserved.</div></div></footer>
 <dialog id="staff" aria-labelledby="staff-heading">
 <div class="dialog-title"><h2 id="staff-heading">케어브릿지 임직원 전용</h2><button type="button" class="close" aria-label="닫기">×</button></div>
 <p>기존 청소관리 비밀번호로 입장하세요. 회사 장부는 등록된 업무 계정으로 로그인해야 보입니다.</p>
 <nav aria-label="임직원 업무"><a href="${service}/care/cb">CB 통합시스템</a><a href="${service}/care/mro">MRO 구매관리</a><a href="${service}/care/mro#14">대납 관리</a><a href="${service}/care/mro#13">사용자 권한 설정</a><a href="${service}/care/mro?view=cleaning">미화 용역비 견적</a><a href="${service}/?project=care">청소관리 자료실</a></nav></dialog>
 <div class="toast" role="status" aria-live="polite"></div>
 <dialog id="fallback"><h2>복사할 내용</h2><textarea readonly aria-label="복사할 내용"></textarea><button type="button" class="close primary">닫기</button></dialog>
 </body></html>`
 const main=`<main id="main">
 <section class="hero"><img src="hero.webp" fetchpriority="high" alt="" width="1672" height="941">
 <div class="wrap"><div class="hero-copy"><p class="eyebrow">CAREBRIDGE</p>
 <h1>공간을 돌보고,<br>사람과 일을 잇습니다.</h1>
 <p>사업장 시설관리부터 소모품 구매와 대납 정산까지<br>케어브릿지가 현장 운영을 함께합니다.</p>
 <div class="hero-actions"><a class="primary" href="portal.html">고객사 포털</a><a class="secondary" href="#services">서비스 소개</a></div>
 </div></div></section>
 <section aria-label="고객사 업무 바로가기" class="shortcuts"><div class="wrap quick">
 ${actions.map(([ic,title,sub,view])=>`<a href="${portal}?view=${view}#${({requests:'2',quotes:'5',advances:'14'})[view]}">${icon(ic)}<div><h2>${title}</h2><p>${sub}</p></div></a>`).join('')}
 </div></section>
 <section class="wrap about" id="about"><div><p class="label">ABOUT CAREBRIDGE</p><h2>케어브릿지가 하는 일</h2></div>
 <p>아파트에서 에어컨 청소를 신청한 입주민과 건물의 시설 보수를 맡은 관리자는 모두 약속한 날에 일이 끝났는지 알아야 합니다. 케어브릿지는 현장에 맞는 인력을 배정하고, 필요한 자재를 조달하며, 작업을 마칠 때까지 진행 상황을 고객과 공유합니다.</p></section>
 <section class="wrap services" id="services" aria-label="사업영역">
 <img src="facility.webp" alt="시설 담당자가 건물 내 설비를 점검하는 모습" loading="lazy" width="1448" height="1086">
 <div><p class="label">OUR SERVICES</p><h2>사업영역</h2>${details(services,'service',true)}</div></section>
 <section id="help" class="help"><div class="wrap"><div><p class="label">CUSTOMER GUIDE</p><h2>자주 묻는 질문</h2><a href="portal.html#register" class="under">고객사 등록 안내</a></div>
 <div class="faqs">${details(faqs,'faq')}</div></div></section>
 </main>`
 const work=`<main id="main" class="portal">
 <section class="welcome"><div class="wrap login-layout"><div class="welcome-text"><p class="label">CUSTOMER PORTAL</p><h1>고객사 포털</h1>
 <p>전달받은 고객사 비밀번호로 업무 메뉴를 여세요.<br>사업장의 구매·대납 내역은 등록된 담당자만 확인할 수 있습니다.</p>
 <div class="portal-address"><span>${home}portal</span><button type="button" data-copy="address">${icon('copy')}주소 복사</button></div></div>
 <form class="client-signin" id="login" method="post" target="_top" action="${service}/api/customer-login" accept-charset="UTF-8">
 <label for="client-secret">고객사 비밀번호</label>
 <input id="client-secret" name="password" type="password" required autocapitalize="none" autocorrect="off" spellcheck="false" autocomplete="current-password" maxlength="100" placeholder="비밀번호 입력">
 <button type="submit" class="primary">고객사 로그인</button>
 <div><a href="#register">처음 이용하시나요?</a><a href="${portal}">이미 로그인한 경우</a></div>
 </form></div></section>
 <section class="wrap tasks" aria-label="고객사 업무">
 ${actions.map(([ic,title,sub,view,body,button])=>`<article>${icon(ic)}<h2>${title}</h2><p>${body}</p><a class="primary" href="${portal}?view=${view}#${({requests:'2',quotes:'5',advances:'14'})[view]}">${button}</a></article>`).join('')}
 </section>
 <div class="wrap extra"><a href="${portal}?view=search#3">${icon('search')}구매할 상품 찾기</a><a href="./#help">자주 묻는 질문</a></div>
 <section class="wrap ledger" id="ledger"><div><p class="label">PAYMENT GUIDE</p><h2>대납 내역 읽는 법</h2><p>케어브릿지가 확인한 입금액과 지급액을 기록합니다. 포털에서 송금하거나 은행 내역을 자동으로 불러오지는 않습니다.</p></div>
 <dl><div><dt>미입금액</dt><dd>요청액에서 입금액을 뺀 금액</dd></div><div><dt>보관 잔액</dt><dd>입금액에서 지급액을 뺀 금액</dd></div><div><dt>미지급액</dt><dd>요청액에서 지급액을 뺀 금액</dd></div></dl></section>
 <section id="register" class="help"><div class="wrap"><div><p class="label">ACCOUNT ACCESS</p><h2>고객사 등록 안내</h2></div><div>
 <h3>담당 사업장 등록을 요청해 주세요.</h3>
 <p>견적·대납 내역을 확인하려면 아래 문구를 복사해 빈칸을 채운 후 기존에 연락하던 케어브릿지 담당자에게 보내주세요. 담당자가 권한을 등록하면 같은 이메일의 ChatGPT 계정으로 본인을 확인할 수 있습니다.</p>
 <div class="template"><p id="request-text">케어브릿지 고객사 포털 등록을 요청합니다.<br>회사명 [　]　사업장명 [　]<br>담당자 이름 [　]　로그인 이메일 [　]</p>
 <button data-copy="template" type="button">${icon('copy')}문구 복사</button></div>
 <p class="note">등록에 비밀번호나 계좌번호는 필요하지 않습니다.</p>
 </div></div></section></main>`
 return top+(isPortal?work:main)+footer
}
for(const file of ['index','portal'])writeFileSync('./'+file+'.html',page(file==='portal'))
