# 신대방 볼링 기록지 — 다른 PC에서 대화 이어가기

새 PC에서 이 저장소를 받고 Claude Code를 이 폴더에서 연 뒤 **"HANDOFF.md 읽고 이어서 하자"** 라고 말하면 됩니다.
(자세한 변경 이력은 `인수인계.md`, 배포 절차는 `배포가이드.md`)

## 앱 개요
- 한국어 모바일 PWA. 볼링 점수·프레임 기록, 개인전적, 시즌MVP, 경기등록, 팀짜기.
- 운영(메인): https://sindaebang-bowling.pages.dev (Cloudflare Pages Production)
- 테스트: https://test.sindaebang-bowling.pages.dev (Preview 브랜치 `test`)
- 백엔드: Google Apps Script 웹앱 + 구글 시트. **테스트와 메인은 서버·시트가 따로**다 (2026-11-25 분리).

## 폴더
- `test-deploy/` — **원본(소스 오브 트루스)**. 모든 작업은 여기서 시작.
- `main-deploy/` — 메인 배포본. 메인 반영 때 test-deploy에서 다시 만든다.
- `server/Code.gs` — 메인 서버 코드, `server/Code_test.gs` — 테스트 서버 코드(시트 ID만 다름).
- 나머지(`index.html` 등 루트, `deploy/`)는 예전 사본. 무시해도 됨.

## 지켜야 할 규칙 (사용자 지시)
1. **시안 먼저**: 화면·기능·부문 변경은 만들기 전에 시안을 보여주고 승인받는다.
2. **테스트 먼저**: 사용자가 "메인에 반영" 하기 전까지 테스트 앱에만 올린다.
3. **서버 분리**: 메인 빌드 때 `main-deploy/config.js`를 테스트에서 복사하지 말 것(메인 주소 유지). `data.js`, `_headers`만 복사.
4. 파일은 Windows CRLF. 패치 스크립트는 `newline=''`로 읽고 `\r\n`으로 쓴다.

## 서버 주소·ID
- 메인 웹앱: `.../macros/s/AKfycbwulsXWMZpaPYX9SfQKs3DtImIB1ky9RUJcSVy3u-Kn9V2AYhyBny0qfi5RGhWCvUtfhw/exec` (config.js)
- 테스트 웹앱: `.../macros/s/AKfycbx4NALf-WSBwJI_8xYIrPnsTn8TOfTujjRpYQu1Ty5Y0dYNc284w0MmGquuln86x1quMA/exec` (test-deploy/config.js)
- 메인 시트 ID: `16S-DetB9yqKhVJupE2cRVy-zEax2Ljc4QXv36tlchag`, 테스트 시트(2026-11-25 복사본): `1bn2zRwfh-dFU8kDD7o8HxP9_8ezQKDkFCF-ttIYWRSk`
- 비밀값(`ADMIN_PIN`, `ANTHROPIC_API_KEY`)은 Apps Script 스크립트 속성에만 있고 저장소에 없다.
- 테스트 서버에는 `SEASON_STARTS`, `SEASON_ROSTER`, `PLAYERS` 속성이 아직 옮겨지지 않았다.

## 배포 방법 (Cloudflare Pages, 크롬 확장으로 zip 업로드)
- 주소: `https://dash.cloudflare.com/be4de11add729e66faa75ec259fa91f9/pages/view/sindaebang-bowling/deployments/new`
- 테스트: Preview 선택 → 브랜치 이름칸에 `test` 입력(비어 있으면 다시 입력, `test.sindaebang-bowling.pages.dev` 문구 확인) → `test-deploy.zip`(18개 파일) 업로드 → 저장 및 배포.
- 메인: Production(기본 선택) → `main-deploy.zip`(10개 파일) 업로드 → 저장 및 배포.
- 메인 빌드: test index.html 복사 후 `content="볼링테스트"`→`content="볼링 기록지"`, `<title>[테스트] 볼링 기록지</title>`→`<title>신대방 볼링 기록지</title>`, TABS에서 `, ['lane', '분석'], ['game', '미니게임']` 제거, `main-deploy/sw.js` 캐시 번호 올리기(현재 `bowl-v19`; 테스트는 `bowltest-v2`).
- 폰 PWA는 앱을 완전히 닫았다가 다시 열어야 새 버전이 보일 수 있다.

## 현재 상태
- 메인(bowl-v19): 사진 등록이 **게임별 칸**(한 게임에 사진 여러 장, 이름은 점수로 자동 연결, 같은 줄 중복 의심 표시), 저장은 맨 아래 한 번, 개인전적 카드 등.
- 테스트에만 반영(메인 미반영, 인수인계 13-15): 점수 칸 기본 접힘(`▸ 점수 직접 입력`), 새 경기에서도 사진 등록, `첫 사진과 같은 순서` 버튼.
- 실제 모니터 사진·폰에서의 동작은 아직 확인하지 못했다.

## 미결·대기 (사용자 승인 전엔 시작하지 말 것)
- 팀이 하나뿐인 경기는 "기록게임"으로 처리돼 경기별 요약에 안 나온다. 저장 때 경고 팝업을 넣자고 제안함(미승인).
- 실력 지수(같은 날 참가자 평균 대비 점수, 상위 % 배지)를 개인전적에 넣자고 시안 제시함(미승인).
- 오바리 새 룰(이긴 팀 선수 중 오늘 평균이 에버보다 N점 넘게 낮으면 받을 돈은 공금): N 미정(분석상 -10 추천).
- 시트 수식 열 자동 확장 여부, 3-매치 기준 ▲▼ 순위 변화, "메인 공유 중지"가 무엇을 뜻하는지 — 모두 미확인.
- 테스트 서버에 YouTube Data API v3 서비스 미추가(분석 탭 영상 검색용).
