# 케어브릿지

[회사 홈페이지](https://carebridge.hockeychoi.chatgpt.site/) · [고객사 포털](https://carebridge.hockeychoi.chatgpt.site/portal)

시설관리, 생활 서비스, MRO 구매대행과 대납 관리를 소개하는 케어브릿지의 공개 웹사이트입니다.

## 페이지 구성

- `index.html`은 회사 소개와 사업영역, 고객사 업무 바로가기, 자주 묻는 질문을 제공합니다.
- `portal.html`에서 구매 요청, 견적 확인, 대납 내역 조회 및 담당자 등록 절차를 안내합니다.
- 고객사 비밀번호는 서버에서 확인합니다. 사업장별 거래 내역을 조회하려면 등록된 담당자 계정으로 본인을 확인해야 합니다. 공유 링크에는 비밀번호나 인증 정보가 포함되지 않습니다.

## 수정 및 점검

Node.js 22 이상에서 저장소 루트를 기준으로 아래 명령을 실행합니다. 추가 패키지는 필요하지 않습니다.

```sh
node scripts/render.mjs
node --check app.js
node scripts/check.mjs
```

페이지 문구와 링크는 `scripts/render.mjs`에서 관리합니다. 변경한 뒤 두 HTML을 다시 생성하여 함께 커밋합니다. 스타일과 메뉴 동작은 각각 `main.css`, `app.js`에 있습니다. 정적 웹 서버에서 별도 빌드 없이 사이트를 열 수 있습니다.

공개용 파일만 관리합니다. 고객사 원장, 실제 견적서, 입출금 증빙, 로그인 정보와 계정 목록은 커밋하지 않습니다.

## 저작권

© 주식회사 케어브릿지. Pretendard의 사용 조건은 [OFL.txt](OFL.txt)에 있습니다.
