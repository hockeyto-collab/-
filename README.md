# 케어브릿지

[회사 홈페이지](https://carebridge.hockeychoi.chatgpt.site/) · [회원사 안내](https://carebridge.hockeychoi.chatgpt.site/portal)

케어브릿지 회사소개, 생활 케어, 플랫폼 운영 지원, 사업장 시설관리, 인력 양성, 세정 제품과 MRO 구매대행을 안내하는 회사 홈페이지입니다.

## 업무별 연결

- [회원사 전용 프로그램](https://carebridge.hockeychoi.chatgpt.site/portal)에서 비밀번호를 확인하면 구매 진행, 견적 확인, 대납 현황을 볼 수 있습니다. 등록된 담당자는 본인 계정에 연결된 사업장만 확인합니다. 그 외에는 예시가 표시됩니다.
- [임직원 프로그램](https://senior-projects.hockeychoi.chatgpt.site/?project=care)은 기존 청소관리 프로젝트를 직접 열어 같은 통합시스템과 자료실을 사용합니다. 발행한 자료는 두 곳에 함께 반영되며, 열어 둔 자료 목록도 5분마다 최신 내역을 확인합니다.
- `portal.html`은 로그인 안내장과 썸네일 공유, 링크 복사, 단계별 업무 바로가기와 등록 방법을 제공합니다. 회원사 링크 공유와 비밀번호 확인은 케어브릿지 공식 주소에서 진행합니다. 정적 미러에서는 회원사 비밀번호를 받지 않습니다.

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

[썸네일 보기](https://carebridge.hockeychoi.chatgpt.site/card) 화면은 케어브릿지 이미지 한 장이며 이미지 전체를 누르면 회원사 로그인으로 이동합니다.
