# Mission 1-2 · 미션 학습 노트

미션에서 배운 내용을 등록, 조회, 수정, 삭제하는 React SPA(페이지를 새로 받지 않고 화면만 바꾸는 웹 앱)입니다. 배운 것이 흩어지지 않게 한곳에 모으고, 아직 학습 중인 노트를 골라 다시 볼 수 있습니다. 노트는 누구나 읽고, 로그인한 사람은 자기 노트만 고칩니다.

## 한눈에 보기

| 항목 | 내용 |
| --- | --- |
| 만든 것 | 학습 노트 웹 앱. 노트 페이지 5개, 로그인과 가입, 없는 주소 안내 화면 |
| 배포 주소 | <https://mission1-2-j663.vercel.app> ([동작 확인 기록](#배포-동작-확인-기록)) |
| 사용 기술 | React 19, React Router 7, Supabase(원격 데이터베이스와 로그인), Vite, 순수 CSS, JavaScript |
| 확인한 환경 | 배포 주소는 2026-12-23 브라우저 확인. 빌드와 화면 시험은 2026-12-24, 로그인 기능은 2026-12-27, Node.js 22.24 |
| 필수 요구사항 | 아래 달성표의 29개 모두 충족 |
| 보너스 과제 | 3개 모두 구현: 전역 상태(Context), 메모이제이션, 로그인과 보호 라우트 ([달성표](#보너스-과제)) |
| 저장소 | <https://github.com/Pikachu141695/Mission1-2> |

## 둘러보는 순서

위에서부터 누르면 실제 화면, 주소, 입력, 상태, 데이터 순서로 설명이 이어집니다.

| # | 볼 것 | 핵심 |
| --- | --- | --- |
| 1 | [배포 확인 기록](#배포-동작-확인-기록) | 배포한 주소에서 등록부터 삭제까지 한 기록과 화면입니다. 노트는 Supabase에 저장됩니다. |
| 2 | [라우트](#라우트)와 [새로고침](#새로고침과-서버-설정) | 주소마다 다른 페이지를 그립니다. 새로고침해도 서버가 같은 앱을 돌려줘 화면이 유지됩니다. |
| 3 | [입력과 저장](#2-입력-검증-제출-중-등록) | 빈칸이면 요청을 보내지 않고 알려 줍니다. 저장 중에는 버튼이 잠겨 한 번만 저장됩니다. |
| 4 | [로딩, 실패, 빈 상태](#비동기-상태와-화면) | 조회하는 화면 네 곳이 RequestView 하나를 써서 상태 표시 방식이 같습니다. |
| 5 | [컴포넌트와 상태](#props와-state-상태를-둔-위치) | 재사용 컴포넌트 12개로 나누고, 상태는 그 값을 쓰는 곳 가까이에 뒀습니다. |
| 6 | [useEffect 확인 실험](#useeffect-확인-실험) | 조회는 화면을 그린 뒤 시작합니다. 안전장치를 빼면 조회가 끝없이 반복되거나 화면이 뒤바뀝니다. |
| 7 | [로그인과 보호 라우트](#로그인과-보호-라우트) | 로그인한 사용자를 Context로 함께 씁니다. 로그인하지 않으면 쓰기 화면 대신 로그인 화면이 나옵니다. |
| 8 | [접근 규칙](#supabase-테이블과-접근-규칙) | 읽기는 누구나, 쓰기는 자기 노트만 됩니다. 화면이 아니라 데이터베이스가 막습니다. |

### 짧은 시연

설치 없이 배포 주소에서 합니다. 1번에서 가입하거나 로그인해야 다음 순서로 갈 수 있습니다.

| 순서 | 할 일 | 보여야 하는 것 |
| --- | --- | --- |
| 1 | 로그아웃한 채 [새 노트 화면](https://mission1-2-j663.vercel.app/notes/new) 열기 | 로그인 화면으로 이동. 가입하거나 로그인하면 새 노트 화면으로 돌아옴 |
| 2 | 빈 채로 `저장` | 입력칸 세 곳 아래에 입력 안내 |
| 3 | 미션 번호 `1-2`, 제목 `시연 노트`, 배운 내용 한 줄을 적고 `저장` | 상세 화면과 `노트를 저장했습니다.` |
| 4 | F5로 새로고침 | 로그인이 유지되고, 저장 안내는 사라짐 |
| 5 | `수정`에서 이해 상태를 `이해 완료`로 바꿔 저장한 뒤 `삭제`, `삭제하기` | 수정 안내가 나오고, 삭제하면 목록으로 이동 |
| 6 | [없는 주소 `/nope`](https://mission1-2-j663.vercel.app/nope) 열기 | `페이지를 찾을 수 없습니다` |

Supabase 무료 프로젝트는 7일 동안 사용이 적으면 일시 정지될 수 있습니다([Supabase 안내](https://supabase.com/docs/guides/platform/free-project-pausing)). 시연 전에 목록이 열리는지 먼저 확인합니다.

## 요구사항 달성표

과제에 적힌 요구사항을 옮기고, 실제 결과와 확인할 곳을 붙였습니다. O는 충족, △는 일부 충족, X는 하지 않은 것입니다. 화면 시험의 데이터베이스 응답은 흉내 낸 것이고, 실제 배포와 DB 확인은 2026-12-23 기록입니다.

### 라우팅과 구조

| 요구사항 | 달성 | 실제 결과 | 확인할 곳 |
| --- | --- | --- | --- |
| 라우팅 있는 SPA, 라우트 5개 이상(목록 `/items`, 상세 `/items/:id` 형태 포함) | O | `/`, `/notes`, `/notes/new`, `/notes/:id`, `/notes/:id/edit` | [표](#라우트), [코드](src/App.jsx#L12-L34) |
| 잘못된 주소 접근 시 Not Found 페이지 | O | `없는 주소 /nope: "페이지를 찾을 수 없습니다"` | [기록](#5-빈-상태와-없는-주소), [코드](src/pages/NotFoundPage.jsx#L4-L14) |
| 네비게이션 링크, 공통 레이아웃(헤더) | O | 모든 페이지 위에 홈, `노트 목록`, `새 노트`, `로그인` 링크 | [코드](src/components/Layout.jsx#L23-L44) |
| 폴더 분리: `pages`, `components`, `hooks` 또는 `lib` | O | `src/` 아래 네 폴더를 모두 사용 | [설명](#폴더-구조) |
| 서비스 주제를 정해 단일 핵심 데이터 CRUD | O | 학습 노트 한 가지, `notes` 테이블 하나 | [설명](#supabase-테이블과-접근-규칙), [코드](supabase/schema.sql#L3-L12) |

### 컴포넌트와 상태

| 요구사항 | 달성 | 실제 결과 | 확인할 곳 |
| --- | --- | --- | --- |
| 재사용 컴포넌트 8개 이상, prop에 따라 동작이나 표시가 달라짐 | O | 12개(`Layout`과 `ProtectedRoute` 제외) | [표](#재사용-컴포넌트-12개와-나눈-기준), [사용처](#사용처-확인) |
| 페이지 컴포넌트와 UI 컴포넌트 분리 | O | 노트 DB 코드를 불러오는 파일에 `src/components`의 파일이 없음 | [기록](#사용처-확인) |
| 로딩, 에러, 빈 상태를 재사용 컴포넌트로 통일 | O | `표시할 데이터가 없습니다.`, `요청에 실패했습니다. 다시 시도하세요.` | [사용처](#사용처-확인), [코드](src/components/RequestView.jsx#L7-L16) |
| 폼 입력 상태(controlled input) | O | `글자 수 표시: "19 / 5000자"`, 입력할 때마다 state 갱신 | [코드](src/components/NoteForm.jsx#L14-L26), [기록](#2-입력-검증-제출-중-등록) |
| 목록과 상세 데이터, 로딩과 에러 상태를 React로 관리 | O | `status` 하나로 loading, success, error를 구분 | [코드](src/hooks/useRequest.js#L5-L25), [표](#props와-state-상태를-둔-위치) |
| 조회나 갱신 흐름 1개 이상을 커스텀 훅으로 분리 | O | `useNotes()`, `useNote(id)`, `useRequest` | [설명](#커스텀-훅을-나눈-이유), [코드](src/hooks/useNotes.js#L7-L17) |
| 이벤트가 상태를 바꿔 화면이 달라지는 곳 3군데 이상 | O | 필터, 검증 안내, 글자 수, 삭제 확인, 다시 시도 | [설명](#이벤트가-화면-변화로-이어지는-흐름), [기록](#1-조회와-새로고침) |

### CRUD와 폼

| 요구사항 | 달성 | 실제 결과 | 확인할 곳 |
| --- | --- | --- | --- |
| CRUD는 Supabase 원격 데이터 기준 | O | `GET`, `POST`, `PATCH`, `DELETE`를 `/rest/v1/notes`로 보냄 | [기록](#모의-응답으로-확인한-화면-동작), [코드](src/lib/notesApi.js#L11-L46) |
| 목록 조회: 리스트 UI 렌더링 | O | `/notes 응답 후 목록 3건` | [기록](#1-조회와-새로고침), [코드](src/components/NoteList.jsx#L6-L28) |
| 상세 조회: 라우트 파라미터로 특정 데이터를 불러옴 | O | `useParams`의 `id`를 `id=eq.` 조건으로 보냄 | [기록](#1-조회와-새로고침), [코드](src/pages/NoteDetailPage.jsx#L17-L18) |
| 등록과 수정: 제출에 성공하면 이동 또는 갱신 | O | 상세로 이동하고 등록은 `노트를 저장했습니다.`, 수정은 `노트를 수정했습니다.` | [등록 기록](#2-입력-검증-제출-중-등록), [수정 기록](#3-수정과-삭제), [등록 코드](src/pages/NoteNewPage.jsx#L9-L13), [수정 코드](src/pages/NoteEditPage.jsx#L18-L21) |
| 삭제 후 목록 갱신 또는 이동 | O | `삭제 뒤: 주소 /notes` | [기록](#3-수정과-삭제), [코드](src/pages/NoteDetailPage.jsx#L26-L37) |
| 필수값 검증(비어 있으면 제출 불가) | O | `제목을 입력해 주세요.`, 이때 보낸 요청 0건 | [기록](#2-입력-검증-제출-중-등록), [코드](src/lib/noteFields.js#L13-L22) |
| 에러 메시지를 입력칸 근처나 상단에 표시 | O | 해당 입력칸 바로 아래에 표시 | [코드](src/components/Field.jsx#L3-L19), [배포 기록](#배포-동작-확인-기록) |
| 제출 중 버튼 비활성화 등 진행 상태 표시 | O | `저장 중 버튼: "저장 중", 비활성화 true` | [기록](#2-입력-검증-제출-중-등록), [코드](src/components/NoteForm.jsx#L34-L48) |
| 요청 실패(네트워크, 권한, 기타)를 화면에 표시 | O | `TypeError: Failed to fetch`, 권한 오류 문구도 표시 | [기록](#4-요청-실패), [코드](src/components/ErrorState.jsx#L3-L11) |

### 배포와 제출물

| 요구사항 | 달성 | 실제 결과 | 확인할 곳 |
| --- | --- | --- | --- |
| 외부에서 접속 가능한 제출 URL(Vercel 등) | O | <https://mission1-2-j663.vercel.app> | [기록](#배포-동작-확인-기록) |
| 배포 URL에서 목록, 상세 조회와 등록, 수정, 삭제 동작 | O | 2026-12-23 확인, 8단계 모두 정상 | [기록](#배포-동작-확인-기록) |
| 배포 환경변수를 대시보드에 등록, 설정 누락 없이 동작 | O | `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` 등록 | [배포 순서](#배포-vercel), [환경변수](#환경변수와-키) |
| 소스 코드 공유 링크(GitHub URL) | O | <https://github.com/Pikachu141695/Mission1-2> | [저장소](https://github.com/Pikachu141695/Mission1-2) |
| README에 실행 방법(설치, 실행 명령)과 기술 스택 명시 | O | 설치와 실행 명령, 기술별 선택 이유 | [실행](#실행-방법), [스택](#기술-스택과-선택-이유) |

### 제약 사항

| 요구사항 | 달성 | 실제 결과 | 확인할 곳 |
| --- | --- | --- | --- |
| React 18 이상, React 기반(TypeScript와 스타일 방식은 선택) | O | `react@19.3.1`, JavaScript와 순수 CSS | [버전](#실행-방법), [코드](package.json#L11-L16) |
| 백엔드는 Supabase 또는 Firebase, 서버를 따로 만들지 않음 | O | 브라우저에서 Supabase를 바로 부름, 서버 코드 없음 | [코드](src/lib/supabase.js#L3-L16) |
| 키는 `.env`에 두고 `.gitignore`에 포함, 키를 푸시하지 않음 | O | `.gitignore:3:.env`, 커밋 기록의 키 검색 결과 `0` | [기록](#환경변수와-키), [코드](.gitignore#L1-L5) |

### 보너스 과제

| 요구사항 | 달성 | 실제 결과 | 확인할 곳 |
| --- | --- | --- | --- |
| 전역 상태(로그인 사용자, 테마, 알림 중 하나)를 Context 등으로 관리 | O | 로그인 사용자를 `AuthContext`에 두고 메뉴, 보호 라우트, 로그인, 가입, 상세, 수정이 함께 씀 | [설명](#전역-상태를-context에-둔-이유), [코드](src/contexts/AuthContext.jsx#L4-L29) |
| 메모이제이션(useMemo, useCallback, React.memo) 1개 이상 적용 | O | 세 가지 모두 사용. 제목 6글자 입력에 다시 그린 입력칸이 24번에서 6번으로 줄어듦 | [기록](#메모이제이션-확인-실험), [줄 코드](src/components/NoteList.jsx#L6-L19), [입력칸 코드](src/components/Field.jsx#L3-L5) |
| Supabase Auth 로그인 흐름과 보호 라우트 | O | `/notes/new 열기: 주소 /login`, 로그인하면 원래 주소로 돌아옴 | [기록](#로그인-확인-기록), [코드](src/components/ProtectedRoute.jsx#L5-L15) |

## 과제 목표별 설명

| 과제 목표 | 한 문장 답 | 자세히 |
| --- | --- | --- |
| 컴포넌트가 왜 필요한지, 어떤 기준으로 쪼갰는지 | 같은 화면 조각과 규칙을 한 곳에서 고치려고 나눴고, 두 곳 이상에서 쓰는지, 어디서나 같아야 하는지, 페이지가 몰라도 되는 일인지를 봤습니다. | [컴포넌트](#재사용-컴포넌트-12개와-나눈-기준) |
| props와 state의 차이, 상태를 둔 위치(상향과 하향 흐름) | props는 부모가 내려 주는 값이고 state는 컴포넌트가 기억하며 바꾸는 값이라, 그 값을 쓰는 곳들의 가장 가까운 부모에 뒀습니다. | [props와 state](#props와-state-상태를-둔-위치) |
| useEffect의 실행 시점, 의존성, 데이터 요청과의 관계 | 화면을 그린 뒤 조회를 시작하고, 조회 함수(노트 id가 바뀌면 새 함수)나 다시 시도 횟수가 바뀔 때만 다시 조회합니다. | [useEffect](#useeffect가-실행되는-때), [실험](#useeffect-확인-실험) |
| 로딩, 성공, 실패, 빈 상태를 React UI로 표현한 방법 | 훅이 status 하나를 갖고, RequestView가 그 값에 따라 스피너, 에러와 다시 시도, 빈 화면, 내용 중 하나를 그립니다. | [비동기 상태](#비동기-상태와-화면), [기록](#4-요청-실패) |
| 라우팅, 컴포넌트, 상태, 이벤트, 렌더링이 연결되는 과정 | 수정 기능은 주소가 페이지를 고르고, 훅이 조회하고, 입력이 state를 바꾸고, 저장하면 상세 주소로 가서 다시 그립니다. | [흐름](#이벤트가-화면-변화로-이어지는-흐름) |

### 함께 설명할 구조

| 주제 | 한 문장 답 | 자세히 |
| --- | --- | --- |
| 주소 이동과 새로고침 | 앱 안의 이동은 React Router가 하고, 새로고침은 서버가 `index.html`을 돌려줘 앱을 다시 켜는 방식입니다. | [새로고침](#새로고침과-서버-설정) |
| Supabase 테이블과 RLS(행 단위 접근 규칙) | 읽기는 누구에게나 허용하고, 등록과 수정, 삭제는 로그인한 사람이 자기 노트에만 할 수 있게 했습니다. | [접근 규칙](#supabase-테이블과-접근-규칙) |
| 빌드할 때 들어가는 환경변수 | Vite가 빌드할 때 값을 결과 파일에 적으므로, 값을 바꾸면 다시 배포해야 합니다. | [환경변수](#환경변수와-키) |
| 배포 순서 | GitHub 저장소를 Vercel에 연결하고 환경변수 두 개를 등록하면, `main`에 push할 때마다 다시 배포됩니다. | [배포](#배포-vercel) |

## 자주 묻는 질문

### 새로고침하면 왜 404가 아니라 같은 화면이 나오나요?

앱 안에서 이동할 때는 React Router가 브라우저 안에서 화면만 바꿉니다. 새로고침하면 브라우저가 서버에 그 주소를 요청하는데, 서버에는 그런 이름의 파일이 없습니다. `vercel.json`이 파일 없는 주소에 `index.html`을 돌려주므로 앱이 다시 켜지고, 주소를 읽어 같은 페이지를 그립니다. ([기록](#새로고침과-서버-설정))

### 키가 브라우저에 보이는데 괜찮나요?

publishable(anon) 키는 브라우저에 넣도록 만든 키이고, 요청이 익명 사용자(`anon`)의 것임을 알려 줍니다. 데이터를 지키는 것은 키가 아니라 테이블의 권한과 RLS 정책입니다. 지금 정책은 익명에게 읽기만 허용하고, 쓰기는 로그인한 사람의 자기 노트에만 허용합니다. RLS를 건너뛰는 `service_role` 키는 쓰지 않습니다. ([접근 규칙](#supabase-테이블과-접근-규칙))

### 응답이 늦거나, 오기 전에 화면을 떠나면 어떻게 되나요?

응답이 올 때까지 스피너가 보이며, 따로 정한 시간 제한은 없습니다. 조회 중 네트워크가 끊기면 Supabase 라이브러리가 세 번 더 시도해 약 7초 뒤에 에러가 나오고, 떠난 화면의 늦은 조회 응답은 버립니다. 다만 저장 요청은 취소되지 않습니다. 새 노트를 저장하다 `취소`를 누르면 저장이 끝난 뒤 그 노트 화면으로 옮겨 갑니다. 수정하다 `취소`를 누르면 저장은 되지만, 새로고침하기 전까지 예전 내용이 보입니다. ([기록](#6-늦은-응답과-화면-이탈))

### `useCallback`을 빼면 어떻게 되나요?

`useNote`가 렌더링할 때마다 새 조회 함수를 만들고, `useEffect`는 의존성이 바뀌었다고 보고 다시 조회합니다. 조회가 state를 바꿔 다시 렌더링하므로 끝없이 반복됩니다. 이번 실험에서는 2초 동안 요청이 1554번 나갔고 노트는 화면에 나오지 않았습니다. ([실험](#useeffect-확인-실험))

### 목록의 key에 순서 번호가 아니라 `note.id`를 쓴 이유는 무엇인가요?

key는 React가 이전 목록과 새 목록에서 같은 항목을 찾는 이름표입니다. 필터를 누르면 같은 목록에서 항목이 빠지거나 늘어나는데, 순서 번호를 쓰면 번호가 밀려 다른 노트끼리 짝지어집니다. 그러면 필요 없는 부분까지 고쳐 그립니다. 항목 안에 상태가 생기면 그 값이 엉뚱한 줄에 남을 수도 있습니다. ([코드](src/components/NoteList.jsx#L21-L28))

### 보호 라우트가 있는데 데이터베이스 정책은 왜 또 필요한가요?

보호 라우트는 브라우저 안에서 화면만 바꿉니다. 화면을 거치지 않고 API를 직접 부르는 사람은 막지 못합니다. 그래서 테이블의 정책이 `auth.uid() = user_id`인 행만 고치고 지우게 합니다. 실제로 다른 사용자가 API로 수정을 시도하면 바뀐 행이 0건입니다. ([기록](#로그인-확인-기록))

### 로그인 정보는 왜 props가 아니라 Context로 전달하나요?

메뉴, 보호 라우트, 상세, 수정 화면처럼 서로 떨어진 곳에서 같은 값을 쓰기 때문입니다. props로 주면 중간에 있는 컴포넌트가 쓰지도 않는 값을 계속 넘겨야 합니다. 반대로 입력값이나 필터처럼 한 화면에서만 쓰는 값은 Context에 넣지 않았습니다. ([설명](#전역-상태를-context에-둔-이유))

### 목록이 비어 있으면 노트가 없는 건지, 막힌 건지 어떻게 아나요?

RLS가 조회를 막으면 에러가 아니라 빈 결과가 올 수 있어 화면만으로는 구분되지 않습니다. 지금은 읽기를 모두에게 열어 둬서 조회가 막힐 일은 없습니다. Supabase 대시보드의 Table Editor에는 노트가 있는데 앱에서 비어 있으면 정책과 권한을 먼저 확인합니다. ([접근 규칙](#supabase-테이블과-접근-규칙))

## 배포 동작 확인 기록

2026-12-23에 배포 주소 <https://mission1-2-j663.vercel.app>을 브라우저로 열어 확인했습니다. 점검용 노트 하나를 만들어 등록부터 삭제까지 진행했습니다. 로그인 기능을 넣기 전의 기록이라 화면의 메뉴에 `로그인`이 없습니다.

| 순서 | 한 일 | 화면에 나온 결과 | 판정 |
| --- | --- | --- | --- |
| 1 | `/notes/new`에서 빈칸으로 저장 | "미션 번호를 입력해 주세요.", "제목을 입력해 주세요.", "배운 내용을 입력해 주세요." | 정상 |
| 2 | 내용을 적고 저장 (등록) | `/notes/:id`로 이동, "노트를 저장했습니다." | 정상 |
| 3 | 상세 화면에서 새로고침 (상세 조회) | 같은 노트가 다시 나오고, 저장 안내는 사라짐 | 정상 |
| 4 | `/notes` 열기 (목록 조회) | 점검용 노트가 목록 맨 위에 나옴 | 정상 |
| 5 | "학습 중", "이해 완료" 필터 클릭 | 해당 상태의 노트만 나옴 | 정상 |
| 6 | 이해 상태를 "이해 완료"로 바꿔 저장 (수정) | 상세로 이동, "노트를 수정했습니다."와 "이해 완료" 표시 | 정상 |
| 7 | 삭제, 삭제하기 클릭 (삭제) | `/notes`로 이동, "노트를 삭제했습니다.", 목록에서 사라짐 | 정상 |
| 8 | 없는 주소 `/nope` 열기 | "페이지를 찾을 수 없습니다" | 정상 |

각 단계의 배포 화면입니다. 점검용 노트의 주소는 `/notes/a45068bd-5e82-44ce-8897-8e57aa6eb6aa`였고, 점검 뒤 삭제했습니다.

| 등록 | 목록 조회 |
| --- | --- |
| ![배포 화면: 노트를 저장했습니다 안내와 상세 화면](docs/images/1-create.png) | ![배포 화면: 노트 목록 맨 위에 점검용 노트](docs/images/2-list.png) |

| 수정 | 삭제 |
| --- | --- |
| ![배포 화면: 노트를 수정했습니다 안내와 이해 완료 표시](docs/images/3-update.png) | ![배포 화면: 노트를 삭제했습니다 안내와 점검용 노트가 사라진 목록](docs/images/4-delete.png) |

### 로컬에서 확인한 것

요청 실패는 배포 환경에서 일부러 만들기 어려워, 로컬 빌드를 모의 서버에 연결해 자동화 브라우저로 확인했습니다.

| 한 일 | 화면에 나온 결과 | 판정 |
| --- | --- | --- |
| 서버가 에러를 돌려주게 하고 목록 열기 | "요청에 실패했습니다. 다시 시도하세요." | 정상 |
| 서버를 되돌리고 다시 시도 클릭 | 목록이 다시 나옴 | 정상 |
| 노트가 없을 때 목록 열기 | "표시할 데이터가 없습니다." | 정상 |
| 저장 버튼을 누른 직후 | 버튼이 "저장 중"으로 바뀜 | 정상 |
| 삭제한 노트의 주소 열기 | "노트를 찾을 수 없습니다." | 정상 |

화면의 로딩, 잠금, 재시도 같은 세부 동작은 [모의 응답으로 확인한 화면 동작](#모의-응답으로-확인한-화면-동작)에 더 있습니다.

## 모의 응답으로 확인한 화면 동작

2026-12-24에 Ubuntu 24.04.5, Node.js 22.24.0에서 빌드한 앱을 Chrome 159로 열어 확인했습니다. Supabase로 가는 요청은 시험 스크립트(playwright-core 1.66.1, 저장소에는 넣지 않음)가 가로채 정해 둔 응답을 돌려줬습니다. 그래서 아래의 데이터베이스 응답은 모두 흉내 낸 것이고, 주소 `example-project`와 키 `dummy-publishable-key`도 가짜 값입니다. 실제 배포와 DB 확인은 [배포 동작 확인 기록](#배포-동작-확인-기록)입니다. 로그인 기능을 넣기 전의 기록이며, 지금은 등록과 수정, 삭제 전에 [로그인](#로그인과-보호-라우트)이 필요합니다.

### 1. 조회와 새로고침

응답 전에는 스피너 문구가 보입니다. 필터는 이미 받은 목록에서 고르므로 요청을 다시 보내지 않습니다.

```text
/notes 응답 전 화면: "불러오는 중입니다."
/notes 응답 후 목록 3건: key의 역할, props와 state, HTML 문서 구조
보낸 요청: GET /rest/v1/notes?select=*&order=created_at.desc
요청 헤더 apikey: dummy-publishable-key
필터 "이해 완료": HTML 문서 구조
필터 "학습 중": key의 역할, props와 state
필터를 누르는 동안 보낸 요청: 0건
항목 클릭: 주소 /notes/00000000-0000-4000-8000-000000000002
보낸 요청: GET /rest/v1/notes?select=*&id=eq.00000000-0000-4000-8000-000000000002
새로고침 뒤: 주소 /notes/00000000-0000-4000-8000-000000000002, 제목 "props와 state"
홈(/): "노트 3개 중 1개를 이해했습니다.", 다시 볼 노트: key의 역할, props와 state
```

### 2. 입력 검증, 제출 중, 등록

빈칸이면 요청이 나가지 않습니다. 저장 중에는 버튼과 입력칸이 잠기고, 앞뒤 공백을 지운 값이 한 번만 전송됩니다.

```text
빈칸으로 저장: 미션 번호를 입력해 주세요. | 제목을 입력해 주세요. | 배운 내용을 입력해 주세요.
이때 보낸 요청: 0건
제목을 적은 뒤 남은 에러: 미션 번호를 입력해 주세요. | 배운 내용을 입력해 주세요.
글자 수 표시: "19 / 5000자"
저장 중 버튼: "저장 중", 비활성화 true, 제목 칸 잠금 true
잠긴 버튼을 한 번 더 누른 뒤 POST 횟수: 1
보낸 요청: POST /rest/v1/notes?select=*
보낸 본문: {"mission":"1-2","title":"useEffect 정리 함수","content":"화면을 떠나면 늦은 응답을 버린다.","status":"learning"}
저장 뒤: 주소 /notes/00000000-0000-4000-8000-000000000004, 안내 "노트를 저장했습니다."
새로고침 뒤: 안내 0개, 제목 "useEffect 정리 함수"
```

### 3. 수정과 삭제

수정 화면은 기존 값을 채운 폼으로 시작합니다. 삭제는 한 번 더 확인하기 전에는 요청을 보내지 않습니다.

```text
수정 화면: 주소 /notes/00000000-0000-4000-8000-000000000004/edit, 제목 칸의 처음 값 "useEffect 정리 함수"
보낸 요청: PATCH /rest/v1/notes?id=eq.00000000-0000-4000-8000-000000000004&select=*
수정 뒤: 안내 "노트를 수정했습니다.", 상태 표시 "이해 완료"
삭제 클릭: "이 노트를 삭제할까요?", 아직 DELETE 0건
삭제 중 버튼: "삭제 중", 비활성화 true
보낸 요청: DELETE /rest/v1/notes?id=eq.00000000-0000-4000-8000-000000000004&select=*
삭제 뒤: 주소 /notes, 안내 "노트를 삭제했습니다.", 목록 3건
```

### 4. 요청 실패

실패하면 안내 문구와 원인 문구가 함께 나옵니다. 조회(GET)는 네트워크가 끊기면 supabase-js가 자동으로 세 번 더 시도한 뒤에 에러를 알려 줍니다. 저장(POST)은 다시 시도하지 않고, 입력한 내용이 그대로 남습니다.

```text
조회에 500 응답: "요청에 실패했습니다. 다시 시도하세요. / 모의 서버 오류 / 다시 시도"
다시 시도 클릭: 목록 3건, GET은 모두 2번
조회 중 네트워크 끊김: "요청에 실패했습니다. 다시 시도하세요. / TypeError: Failed to fetch / 다시 시도"
GET 시도 4번(x-retry-count 없음, 1, 2, 3), 약 7초 뒤 에러 화면
저장에 권한 오류 응답: "저장하지 못했습니다. 다시 시도하세요. / new row violates row-level security policy for table "notes""
실패 뒤: 주소 /notes/new, 제목 칸 "권한 오류 연습", 버튼 "저장"
저장 중 네트워크 끊김: "저장하지 못했습니다. 다시 시도하세요. / TypeError: Failed to fetch", POST 시도 1번
삭제 실패: "삭제하지 못했습니다. 다시 시도하세요. / 모의 서버 오류", 주소 /notes/00000000-0000-4000-8000-000000000002
```

### 5. 빈 상태와 없는 주소

노트가 없는 것, 없는 id, 없는 주소는 서로 다른 화면입니다. `/notes/abc`처럼 형식이 틀린 id도 상세 라우트에 걸립니다. 데이터베이스는 이런 값에 [오류를 돌려주므로](#supabase-테이블과-접근-규칙), 배포 주소에서는 요청 실패 화면이 나올 것으로 보입니다. 배포 주소에서 확인한 것은 아닙니다.

```text
노트가 없을 때 목록: "표시할 데이터가 없습니다."
노트가 없을 때 홈: "아직 노트가 없습니다. / 첫 노트 쓰기"
없는 id 주소 /notes/00000000-0000-4000-8000-000000000009: "노트를 찾을 수 없습니다. / 목록으로"
없는 주소 /nope: "페이지를 찾을 수 없습니다"
```

### 6. 늦은 응답과 화면 이탈

조회 중에 화면을 떠나면 늦은 응답은 아무것도 바꾸지 않습니다. 반면 저장 중에 `취소`를 누르면 저장 요청은 이미 떠난 뒤라 저장되고, 응답이 온 다음 새 노트 화면으로 옮겨 갑니다. 저장 중에는 `취소` 링크도 막는 것이 고칠 점입니다.

```text
목록 응답(2초) 전에 새 노트로 이동: 3초 뒤 주소 /notes/new, 에러 화면 0개, 앱 예외 0건
저장 중에 "취소" 클릭: 주소 /notes
3초 뒤: 주소 /notes/00000000-0000-4000-8000-000000000004, 안내 "노트를 저장했습니다.", POST 1번
```

## 로그인과 보호 라우트

이메일과 비밀번호로 가입하고 로그인합니다. 비밀번호 확인과 저장은 Supabase Auth가 맡고, 앱은 로그인한 사용자의 `id`와 `email`만 꺼내 씁니다.

| 단계 | 일어나는 일 | 코드 |
| --- | --- | --- |
| 1. 쓰기 주소 열기 | `ProtectedRoute`가 Context의 `user`를 봅니다. 없으면 `/login`으로 보내고, 가려던 주소를 `from`으로 넘깁니다. | [ProtectedRoute](src/components/ProtectedRoute.jsx#L5-L15) |
| 2. 로그인 | `signIn`이 Supabase Auth에 요청합니다. 틀리면 폼 아래에 이유를 보여 줍니다. | [authApi](src/lib/authApi.js#L20-L22) |
| 3. 상태 변경 | Supabase가 로그인됐다고 알려 주면 `AuthProvider`가 `user`를 바꿉니다. | [AuthContext](src/contexts/AuthContext.jsx#L12-L17) |
| 4. 다시 렌더링 | `LoginPage`가 `user`를 보고 `from` 주소로 이동합니다. 메뉴도 로그아웃 버튼으로 바뀝니다. | [LoginPage](src/pages/LoginPage.jsx#L7-L13) |
| 5. 새로고침 | 브라우저에 저장된 로그인을 확인하는 동안 `loading`이 `true`입니다. 그동안은 내보내지 않고 기다립니다. | [ProtectedRoute](src/components/ProtectedRoute.jsx#L10-L11) |

목록과 상세는 로그인하지 않아도 볼 수 있습니다. 등록(`/notes/new`)과 수정(`/notes/:id/edit`)만 보호합니다. 상세 화면의 수정, 삭제 버튼은 글쓴이에게만 보입니다.

### 전역 상태를 Context에 둔 이유

`user`는 메뉴(`Layout`), `ProtectedRoute`, `LoginPage`, `SignupPage`, `NoteDetailPage`, `NoteEditPage`가 씁니다. 가장 가까운 공통 부모가 앱 전체이므로 `AuthProvider`를 맨 바깥에 두고, 필요한 곳에서 `useAuth()`로 꺼냅니다.

Context의 값이 바뀌면 그 값을 쓰는 컴포넌트가 모두 다시 그려집니다. 그래서 자주 바뀌는 입력값은 넣지 않고, 값 객체는 `useMemo`로 재사용합니다. 토큰만 새로 받은 경우에는 같은 사용자이므로 이전 `user`를 그대로 둡니다.

### 로그인 확인 기록

2026-12-27에 Ubuntu 24.04.5 LTS, Node.js 22.24.0에서 빌드한 앱을 Google Chrome for Testing 159로 열어 자동화 스크립트로 확인했습니다. 이번에는 응답을 흉내 내지 않고, Supabase가 쓰는 로그인 서버(supabase/gotrue v2.180.0)와 API 서버(PostgREST v13.0.7), PostgreSQL 17.12를 로컬에 띄워 연결했습니다. 실제 Supabase 프로젝트는 아닙니다. 데이터베이스에는 로그인이 없던 때의 노트 한 개를 넣고 [add-login.sql](supabase/add-login.sql)을 실행했습니다. 이메일과 노트 id는 바꿔 적었습니다.

```text
== 로그인 전
/notes: 노트 목록 / 새 노트 / 전체 / 학습 중 / 이해 완료 / 0-0 / 예전 노트 / 학습 중 / 2026. 12. 27.
메뉴: 미션 학습 노트 | 노트 목록 | 새 노트 | 로그인
예전 노트 상세의 수정 버튼: 0 개
/notes/new 열기: 주소 /login / 로그인 / 이 화면은 로그인해야 쓸 수 있습니다. / 이메일 / 비밀번호 / 로그인 / 처음이라면 가입하기
/notes/:id/edit 열기: 주소 /login
빈칸 로그인: 이메일 주소를 정확히 입력해 주세요. | 비밀번호를 입력해 주세요.
없는 계정: 요청을 처리하지 못했습니다. / 이메일 또는 비밀번호가 맞지 않습니다.
== 가입과 등록
짧은 비밀번호: 비밀번호를 8자 이상 입력해 주세요.
가입 뒤: 주소 /notes/new 메뉴: 미션 학습 노트 | 노트 목록 | 새 노트 | a@example.com | 로그아웃
저장 뒤: 주소 /notes/<노트 id> / 노트를 저장했습니다. / 미션 1-2 · 2026. 12. 27. 학습 중 / Context로 로그인 공유 / 로그인한 사용자는 여러 화면이 함께 쓴다. / 수정 / 삭제
새로고침으로 수정 화면 열기: 주소 /notes/<노트 id>/edit , 제목 칸 Context로 로그인 공유
수정 뒤: 노트를 수정했습니다.
```

다른 사용자 B로 가입해 A의 노트를 건드려 봤습니다. 화면에서는 버튼이 없고, API를 직접 불러도 바뀐 행이 없거나(`[]`) 거절됩니다.

```text
== 다른 사용자 B
A의 노트 상세: 수정 버튼 0 개
A의 노트 수정 주소: 노트 수정 / 내가 쓴 노트만 수정할 수 있습니다. / 노트로 돌아가기
B가 API로 A의 노트 수정: 200 []
B가 API로 A의 노트 삭제: 200 []
B가 A의 이름으로 등록: 403 {"code":"42501","details":null,"hint":null,"message":"new row violates row-level security policy for table \"notes\""}
로그인 없이 등록: 401 {"code":"42501","details":null,"hint":null,"message":"permission denied for table notes"}
로그인 없이 삭제: 401 {"code":"42501","details":null,"hint":null,"message":"permission denied for table notes"}
```

수정 화면에서 로그아웃하면 로그인 화면으로 가고, 다시 로그인하면 보던 수정 화면으로 돌아옵니다.

```text
== 로그아웃과 다시 로그인
수정 화면에서 로그아웃: 주소 /login 메뉴: 미션 학습 노트 | 노트 목록 | 새 노트 | 로그인
로그인 뒤: 주소 /notes/<노트 id>/edit
로그인한 채 /login 열기: 주소 /notes
삭제 뒤: 노트를 삭제했습니다.
/nope: 페이지를 찾을 수 없습니다 / 주소가 바뀌었거나 없는 페이지입니다. / 홈으로
```

## 기술 스택과 선택 이유

| 기술 | 선택 이유 |
| --- | --- |
| React 19 | 미션의 필수 조건입니다. 화면을 컴포넌트로 나누고 state로 갱신합니다. |
| React Router 7 | 새로고침 없이 주소에 따라 페이지를 바꿉니다. |
| Supabase | 노트는 제목, 내용, 상태처럼 칸이 정해진 표 형태라 관계형 데이터베이스가 맞습니다. 표를 SQL 파일로 남길 수 있고, 서버를 만들지 않고도 브라우저에서 CRUD와 로그인을 할 수 있습니다. Firebase의 Firestore는 문서형이라 이 데이터에는 이점이 적습니다. |
| Vite | 개발 서버와 빌드 설정이 간단합니다. |
| 순수 CSS | 화면이 적어 스타일 라이브러리가 필요하지 않습니다. |

## 실행 방법

1. [Supabase](https://supabase.com)에서 프로젝트를 만들고 SQL Editor에서 `supabase/schema.sql`을 실행합니다. 로그인이 없던 예전 테이블이 있다면 대신 `supabase/add-login.sql`을 단계대로 실행합니다.
2. `.env.example`을 `.env`로 복사하고 프로젝트 URL과 publishable(anon) 키를 넣습니다. `service_role`이나 secret 키는 넣지 않습니다. `.env`는 `.gitignore`에 있어 저장소에 올라가지 않습니다.
3. 설치하고 실행합니다.

```bash
npm install
npm run dev
```

빌드 결과를 확인하려면 다음 명령을 씁니다. `.env` 없이 빌드하면 화면은 열리지만 조회할 때 환경변수 안내가 나옵니다.

```bash
npm ci
npm run build
npm run preview
```

2026-12-24에 Node.js 22.24.0, npm 10.9.9에서 `npm ci`로 설치한 버전은 다음과 같습니다. 저장소에는 자동 시험과 lint 설정이 없습니다.

```text
+-- @supabase/supabase-js@2.121.0
+-- @vitejs/plugin-react@6.4.0
+-- react-dom@19.3.1
+-- react-router-dom@7.18.8
+-- react@19.3.1
`-- vite@8.4.5
```

## 배포 (Vercel)

1. Vercel에서 이 저장소를 가져옵니다.
2. Environment Variables에 `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`를 등록합니다.
3. 배포합니다. `vercel.json`이 상세 주소로 바로 접속해도 앱이 열리게 해 줍니다.

`main`에 push하면 Vercel이 다시 빌드해 배포합니다. 환경변수는 빌드할 때 들어가므로, 값을 바꾼 뒤에는 다시 배포해야 반영됩니다.

## 라우트

| 주소 | 페이지 | 역할 |
| --- | --- | --- |
| `/` | `HomePage` | 이해한 노트 수와 다시 볼 노트 |
| `/notes` | `NotesPage` | 목록 조회, 이해 상태 필터 |
| `/notes/new` | `NoteNewPage` | 등록 (로그인 필요) |
| `/notes/:id` | `NoteDetailPage` | 상세 조회, 삭제 |
| `/notes/:id/edit` | `NoteEditPage` | 수정 (로그인한 글쓴이만) |
| `/login` | `LoginPage` | 로그인 |
| `/signup` | `SignupPage` | 가입 |
| `*` | `NotFoundPage` | 없는 주소 안내 |

모든 페이지는 `Layout` 안에 그려지므로 헤더 메뉴가 공통으로 보입니다.

### 새로고침과 서버 설정

주소를 열거나 새로고침하면 브라우저가 그 주소를 서버에 요청합니다. 빌드 결과의 파일은 `index.html`과 `assets/`뿐이라, 설정이 없는 서버는 `/notes`에 404를 줍니다. [vercel.json](vercel.json)은 파일이 없는 주소에 `index.html`을 돌려주게 합니다.

2026-12-24에 같은 빌드 결과를 두 서버로 열어 비교했습니다. 일반 파일 서버는 404를 주고, `vite preview`는 `index.html`을 돌려줍니다. `vite preview`는 이 동작이 기본이며 `vercel.json`을 읽는 것은 아닙니다. 실제 배포의 새로고침은 [확인 기록](#배포-동작-확인-기록) 3번입니다.

```console
$ cat vercel.json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
$ python3 -m http.server 8112 --bind 127.0.0.1 --directory dist </dev/null >/dev/null 2>&1 &
[1] 13319
$ sleep 1; for p in / /notes /notes/abc/edit; do curl -s -o /dev/null -w "%{http_code} $p\n" http://127.0.0.1:8112$p; done
200 /
404 /notes
404 /notes/abc/edit
$ node_modules/.bin/vite preview --host 127.0.0.1 --port 8112 --strictPort </dev/null >/dev/null 2>&1 &
[1] 13327
$ sleep 2; for p in / /notes /notes/abc/edit; do curl -s -o /dev/null -w "%{http_code} $p\n" http://127.0.0.1:8112$p; done
200 /
200 /notes
200 /notes/abc/edit
```

## 폴더 구조

| 폴더 | 책임 |
| --- | --- |
| `src/pages/` | 라우트 하나에 대응하는 화면입니다. 어떤 데이터를 조회하고 저장 뒤 어디로 갈지 정합니다. |
| `src/components/` | 재사용 UI입니다. 노트 데이터베이스를 모르고 props로 받은 것을 그립니다. `Layout`과 `ProtectedRoute`만 로그인 상태를 Context에서 읽습니다. |
| `src/contexts/` | 앱 전체가 함께 쓰는 상태입니다. 로그인한 사용자가 있습니다. |
| `src/hooks/` | 데이터 조회와 안내 문구처럼 React 상태가 필요한 로직입니다. |
| `src/lib/` | React와 관계없는 코드입니다. Supabase 연결, CRUD와 로그인 함수, 폼 검증이 있습니다. |

## 재사용 컴포넌트 12개와 나눈 기준

아래 세 경우에 컴포넌트로 나눴습니다.

1. **두 곳 이상에서 쓰는 UI**: 예를 들어 `NoteForm`은 등록과 수정이, `NoteList`는 홈과 목록이 함께 씁니다.
2. **모든 페이지에서 같아야 하는 규칙**: 로딩, 에러, 빈 상태는 `RequestView` 하나가 정합니다.
3. **페이지가 몰라도 되는 세부 사항**: 라벨과 에러 문구를 연결하는 일은 `Field` 안에 둡니다.

| 컴포넌트 | props에 따라 달라지는 것 |
| --- | --- |
| `Button` | `to`가 있으면 링크, 없으면 버튼. `variant`로 모양 |
| `Field` | `as`로 input, textarea, select. `error`가 있으면 에러 문구 |
| `StatusBadge` | `status`에 따른 문구와 색 |
| `Loading` | `message` 문구 |
| `ErrorState` | `message`, `detail` 문구. `onRetry`가 있으면 다시 시도 버튼 |
| `EmptyState` | `message` 문구와 `children`으로 넣는 버튼 |
| `Notice` | `message`가 있을 때만 성공 안내 |
| `RequestView` | `request.status`에 따라 로딩, 에러, 빈, 성공 화면 |
| `FilterBar` | `options` 버튼 목록과 선택된 `value` |
| `NoteList` | `notes` 배열 |
| `NoteForm` | `initialValues`, `submitLabel`, `onSubmit`으로 등록과 수정 구분 |
| `AuthForm` | `isSignup`, `submitLabel`, `onSubmit`으로 로그인과 가입 구분 |

`Layout`은 공통 틀이고 `ProtectedRoute`는 화면을 그리지 않는 문지기라 이 표에서 뺐습니다.

### 사용처 확인

첫 명령은 노트 데이터베이스 코드를 불러오는 파일을 찾습니다. `src/components`의 파일은 하나도 없습니다. 두 번째 명령은 컴포넌트를 쓰는 파일 이름을 보여 줍니다.

```console
$ grep -rlE 'notesApi|supabase\.js' src | sort
src/hooks/useNotes.js
src/lib/authApi.js
src/lib/notesApi.js
src/pages/NoteDetailPage.jsx
src/pages/NoteEditPage.jsx
src/pages/NoteNewPage.jsx
$ for c in Button Field StatusBadge Loading ErrorState EmptyState Notice RequestView FilterBar NoteList NoteForm AuthForm; do echo "$c: $(grep -rlE "<$c([ />]|$)" src | sort | xargs -n1 basename | sed 's/\.jsx//' | tr '\n' ' ')"; done
Button: AuthForm ErrorState Layout NoteForm HomePage NotFoundPage NoteDetailPage NoteEditPage NotesPage 
Field: AuthForm NoteForm 
StatusBadge: NoteList NoteDetailPage 
Loading: ProtectedRoute RequestView LoginPage SignupPage 
ErrorState: AuthForm Layout NoteForm RequestView NoteDetailPage 
EmptyState: RequestView HomePage NotFoundPage NoteDetailPage NoteEditPage NotesPage 
Notice: NoteDetailPage NotesPage SignupPage 
RequestView: HomePage NoteDetailPage NoteEditPage NotesPage 
FilterBar: NotesPage 
NoteList: HomePage NotesPage 
NoteForm: NoteEditPage NoteNewPage 
AuthForm: LoginPage SignupPage
```

## props와 state, 상태를 둔 위치

- **props**는 부모가 자식에게 주는 값입니다. 받은 쪽은 바꾸지 않습니다.
- **state**는 컴포넌트가 스스로 기억하는 값입니다. 바뀌면 그 컴포넌트를 다시 그립니다.

상태는 그 값을 쓰는 컴포넌트들의 가장 가까운 공통 부모에 두었습니다.

| 상태 | 위치 | 이유 |
| --- | --- | --- |
| 입력값, 검증 에러, 제출 중, 제출 실패 | `NoteForm` | 폼 안에서만 씁니다. |
| 선택한 필터 | `NotesPage` | `FilterBar`와 `NoteList`가 함께 필요로 합니다. |
| 삭제 확인, 삭제 중, 삭제 실패 | `NoteDetailPage` | 상세 화면에서만 씁니다. |
| 로그인한 사용자(`user`), 확인 중(`loading`) | `AuthContext` | 메뉴, 보호 라우트, 여러 페이지가 함께 씁니다. |
| 조회 상태(`status`, `data`, `error`) | `useRequest` 훅 | 조회하는 모든 페이지에서 규칙이 같습니다. |

- **하향 흐름(props)**: `NotesPage`가 `filter`를 `FilterBar`에 `value`로 내려 줍니다.
- **상향 흐름(콜백)**: `FilterBar`에서 클릭하면 `onChange`로 부모에게 알리고, 부모가 `setFilter`를 부릅니다.
- 걸러진 목록은 state로 두지 않습니다. `notes`와 `filter`로 계산할 수 있어서, 따로 저장하면 서로 어긋날 수 있기 때문입니다.

## 커스텀 훅을 나눈 이유

| 훅 | 역할 |
| --- | --- |
| `useRequest(request)` | 요청 하나의 로딩, 성공, 실패와 다시 시도를 관리합니다. 무엇을 조회하는지는 모릅니다. |
| `useNotes()` | 노트 전체를 조회합니다. 홈과 목록이 씁니다. |
| `useNote(id)` | 노트 하나를 조회합니다. `id`가 바뀌면 다시 조회합니다. 상세와 수정이 씁니다. |
| `useFlashMessage()` | 이전 페이지가 넘긴 성공 문구를 한 번만 보여 줍니다. |

훅이 없으면 네 페이지가 같은 `useState`와 `useEffect` 코드를 반복해야 합니다. 나눠 두면 페이지는 `const request = useNotes();` 한 줄만 쓰고, 조회 방식이 바뀌어도 훅만 고치면 됩니다.

## useEffect가 실행되는 때

데이터 요청은 렌더링 중에 하면 그릴 때마다 반복되므로 `useEffect` 안에서 합니다(`src/hooks/useRequest.js`).

```jsx
useEffect(() => {
  let ignore = false;
  // 요청을 보내고, 응답이 오면 ignore가 false일 때만 state를 바꾼다.
  return () => { ignore = true; };
}, [request, attempt]);
```

| 때 | 일어나는 일 |
| --- | --- |
| 화면에 처음 그려진 뒤 | 한 번 실행되어 조회합니다. |
| `request`가 바뀐 뒤 | 다른 노트의 `id`로 바뀐 경우라 다시 조회합니다. |
| `attempt`가 바뀐 뒤 | 다시 시도 버튼을 누른 경우라 다시 조회합니다. |
| 다시 실행되기 직전, 화면을 떠날 때 | 정리 함수가 `ignore`를 `true`로 바꿔 늦게 온 응답을 버립니다. |

- 의존성은 이전 값과 같은지 비교합니다. `useNote`가 `useCallback`을 쓰는 이유는, 매번 새 함수를 만들면 다른 값으로 보여 조회가 끝없이 반복되기 때문입니다.
- 개발 모드에서는 `StrictMode`가 정리 함수를 점검하려고 처음에 두 번 실행합니다. 배포 버전에서는 한 번입니다.

### useEffect 확인 실험

2026-12-24에 [모의 응답](#모의-응답으로-확인한-화면-동작)으로 확인했습니다. 안전장치를 뺀 코드는 저장소 밖의 실험용 복사본이며, 저장소의 코드는 그대로입니다.

**실행 횟수**: 개발 서버에서는 `StrictMode` 때문에 같은 조회가 두 번 나가고, 빌드한 앱에서는 한 번 나갑니다.

```text
== 빌드한 앱(vite preview)
/notes를 한 번 열었을 때 목록 GET: 1번
== 개발 서버(vite dev, StrictMode)
/notes를 한 번 열었을 때 목록 GET: 2번
```

**`useCallback`을 뺀 경우**: 렌더링마다 새 함수가 되어 조회가 끝없이 반복되고, 화면은 로딩에서 벗어나지 못합니다. 요청 횟수는 컴퓨터 속도에 따라 다릅니다.

```diff
@@ -1,4 +1,3 @@
-import { useCallback } from 'react';
 import { fetchNote, fetchNotes } from '../lib/notesApi.js';
 import { useRequest } from './useRequest.js';

@@ -12,6 +11,6 @@
 // 노트 하나를 조회한다. 상세와 수정 페이지가 함께 쓴다.
 // useCallback이 없으면 렌더링마다 새 함수가 되어 useRequest의 useEffect가 끝없이 다시 실행된다.
 export function useNote(id) {
-  const request = useCallback(() => fetchNote(id), [id]);
+  const request = () => fetchNote(id);
   return useRequest(request);
 }
```

```text
== 빌드한 앱, 원래 코드
상세 화면을 연 지 2초: GET 1번, 3초: GET 1번
3초 뒤 화면의 h1 개수: 1
== 실험용 복사본: useNote의 useCallback을 뺌
상세 화면을 연 지 2초: GET 1554번, 3초: GET 2351번
3초 뒤 화면의 h1 개수: 0
```

**늦은 응답을 버리지 않는 경우**: 노트 A의 응답만 2초 늦게 보냈습니다. B 화면에서 뒤로 가기(A)와 앞으로 가기(B)를 빠르게 누르면, `ignore` 검사가 없는 코드는 주소는 B인데 화면에 A를 그립니다.

```diff
@@ -14,10 +14,10 @@
     setState({ status: 'loading', data: null, error: null });
     request()
       .then((data) => {
-        if (!ignore) setState({ status: 'success', data, error: null });
+        setState({ status: 'success', data, error: null });
       })
       .catch((error) => {
-        if (!ignore) setState({ status: 'error', data: null, error });
+        setState({ status: 'error', data: null, error });
       });
     return () => {
       ignore = true;
```

```text
== 빌드한 앱, 원래 코드
늦은 A 응답이 온 뒤: 주소 끝 02 (B), 화면 제목 "props와 state"
== 실험용 복사본: useRequest의 ignore 검사를 뺌
늦은 A 응답이 온 뒤: 주소 끝 02 (B), 화면 제목 "HTML 문서 구조"
```

## 메모이제이션을 쓴 곳

부모가 다시 그려지면 자식도 다시 그려집니다. 메모이제이션은 이전 결과를 기억해 두고 바뀐 것이 없으면 건너뛰는 방법입니다.

| 쓴 것 | 위치 | 이유 |
| --- | --- | --- |
| `React.memo` | [NoteRow](src/components/NoteList.jsx#L6-L19), [Field](src/components/Field.jsx#L3-L5) | props가 그대로인 줄과 입력칸을 다시 그리지 않습니다. |
| `useCallback` | [handleChange](src/components/NoteForm.jsx#L20-L26), [useNote](src/hooks/useNotes.js#L12-L17) | 같은 함수를 넘겨 `Field`의 memo가 효과를 내게 하고, 조회가 반복되지 않게 합니다. |
| `useMemo` | [AuthContext의 value](src/contexts/AuthContext.jsx#L19-L21) | 같은 객체를 넘겨 Context를 쓰는 곳이 괜히 다시 그려지지 않게 합니다. |

모든 컴포넌트에 쓰지는 않았습니다. 비교에도 비용이 들고 코드가 복잡해지므로, 반복해서 그려지는 줄과 글자마다 그려지는 입력칸에만 붙였습니다.

### 메모이제이션 확인 실험

2026-12-27에 [로그인 확인 기록](#로그인-확인-기록)과 같은 환경에서 쟀습니다. 저장소 밖의 복사본 두 개에 렌더 횟수를 세는 줄을 넣고, 한쪽에서만 `memo`를 뺐습니다. 노트 20개는 흉내 낸 응답입니다.

```text
== 렌더 횟수 (실험용 복사본)
memo 있음: 필터 "이해 완료"(10줄 표시)에서 줄 렌더 0 번, "전체"로 되돌릴 때 10 번 / 제목 6글자 입력: {"제목":6}
memo 뺌: 필터 "이해 완료"(10줄 표시)에서 줄 렌더 10 번, "전체"로 되돌릴 때 20 번 / 제목 6글자 입력: {"미션 번호":6,"제목":6,"배운 내용":6,"이해 상태":6}
```

필터를 눌러도 그대로 남는 10줄은 다시 그리지 않습니다. `전체`로 되돌릴 때의 10번은 새로 나타난 줄입니다. 제목을 입력할 때 다시 그린 입력칸은 24번에서 6번으로 줄었습니다. 이 앱은 화면이 작아 눈에 띄는 속도 차이를 잰 것은 아닙니다.

## 비동기 상태와 화면

조회는 `RequestView`가 한 흐름으로 처리합니다. 홈, 목록, 상세, 수정 페이지가 모두 이 컴포넌트를 씁니다.

| 단계 | 조건 | 화면 |
| --- | --- | --- |
| 로딩 | `status === 'loading'` | `Loading` 스피너 |
| 실패 | `status === 'error'` | `ErrorState`와 다시 시도 버튼 |
| 빈 상태 | 성공했지만 `null`이거나 빈 배열 | `EmptyState` |
| 성공 | 데이터가 있음 | 페이지가 넘긴 내용 |

저장과 삭제는 버튼을 눌렀을 때 시작됩니다.

| 단계 | 등록, 수정 (`NoteForm`) | 삭제 (`NoteDetailPage`) |
| --- | --- | --- |
| 시작 전 | 빈칸이나 글자 수 초과면 입력칸 아래 에러, 요청하지 않음 | 정말 삭제할지 확인 |
| 진행 중 | 버튼 "저장 중", 입력칸과 버튼 잠금 | 버튼 "삭제 중", 버튼 잠금 |
| 성공 | 상세로 이동, `Notice`로 안내 | 목록으로 이동, `Notice`로 안내 |
| 실패 | 입력한 내용을 유지하고 `ErrorState` | 상세에 머물고 `ErrorState` |

## 이벤트가 화면 변화로 이어지는 흐름

노트를 수정하는 기능을 예로 들면 다음과 같습니다.

1. **라우팅**: `/notes/:id/edit` 주소가 `NoteEditPage`를 고르고, `useParams`가 `id`를 읽습니다.
2. **컴포넌트**: `NoteEditPage`가 `useNote(id)`로 조회하고, `RequestView`가 로딩을 거쳐 `NoteForm`을 그립니다.
3. **이벤트와 상태**: 글자를 입력하면 `handleChange`가 `setValues`를 부릅니다.
4. **렌더링**: 바뀐 `values`로 입력칸과 글자 수가 다시 그려집니다.
5. **제출**: 저장을 누르면 `submitting`이 `true`가 되어 버튼이 "저장 중"으로 바뀌고 `updateNote`가 실행됩니다.
6. **다시 라우팅**: 성공하면 `navigate`로 상세 페이지로 이동하고, 상세 페이지가 바뀐 노트를 새로 조회합니다.

상태 변화가 화면에 바로 보이는 다른 곳은 다음과 같습니다.

| 이벤트 | 바뀌는 상태 | 화면 변화 |
| --- | --- | --- |
| 필터 클릭 | `filter` (`NotesPage`) | 목록이 걸러집니다. |
| 빈칸으로 저장 | `errors` (`NoteForm`) | 입력칸 아래에 에러가 나옵니다. |
| 삭제 클릭 | `confirming` (`NoteDetailPage`) | 확인 버튼으로 바뀝니다. |
| 다시 시도 클릭 | `attempt` (`useRequest`) | 로딩을 거쳐 다시 조회합니다. |

## Supabase 테이블과 접근 규칙

테이블은 `notes` 하나입니다. 정의는 [supabase/schema.sql](supabase/schema.sql)에 있습니다.

| 칸 | 담는 것 | 규칙 |
| --- | --- | --- |
| `id` | 노트 번호(uuid) | 자동 생성, 기본키 |
| `user_id` | 글쓴이 | 로그인한 사용자의 id가 자동으로 들어감 |
| `mission` | 미션 번호 | 필수, 1자에서 20자 |
| `title` | 제목 | 필수, 1자에서 80자 |
| `content` | 배운 내용 | 필수, 1자에서 5000자 |
| `status` | 이해 상태 | `learning` 또는 `done`, 기본 `learning` |
| `created_at` | 만든 시각 | 자동 |

RLS(Row Level Security)는 행마다 누가 읽고 쓸 수 있는지를 데이터베이스가 검사하는 기능입니다. 로그인하지 않은 방문자의 역할은 `anon`, 로그인한 사람의 역할은 `authenticated`이고, `auth.uid()`는 요청을 보낸 사용자의 id입니다.

```sql
-- 읽기는 누구나 할 수 있습니다. 공개되는 글이니 개인정보를 적지 마세요.
create policy "anyone can read notes" on public.notes
  for select to anon, authenticated using (true);

-- 쓰기는 로그인한 사람이 자기 노트에만 할 수 있습니다.
-- using은 지금 있는 행을, with check는 저장하려는 행을 검사합니다.
create policy "users insert own notes" on public.notes
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "users update own notes" on public.notes
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "users delete own notes" on public.notes
  for delete to authenticated using ((select auth.uid()) = user_id);

revoke all on public.notes from anon, authenticated;
grant select on public.notes to anon;
grant select, insert, update, delete on public.notes to authenticated;
```

2026-12-27에 [로그인 확인 기록](#로그인-확인-기록)의 데이터베이스에서 `add-login.sql`을 실행한 뒤 정책과 권한을 조회했습니다. 실제 요청이 막히는지는 같은 기록의 B 부분에 있습니다.

```text
       policyname       |        roles         |  cmd   |                  qual                   |               with_check                
------------------------+----------------------+--------+-----------------------------------------+-----------------------------------------
 anyone can read notes  | {anon,authenticated} | SELECT | true                                    | 
 users delete own notes | {authenticated}      | DELETE | (( SELECT auth.uid() AS uid) = user_id) | 
 users insert own notes | {authenticated}      | INSERT |                                         | (( SELECT auth.uid() AS uid) = user_id)
 users update own notes | {authenticated}      | UPDATE | (( SELECT auth.uid() AS uid) = user_id) | (( SELECT auth.uid() AS uid) = user_id)
(4 rows)

    grantee    |           string_agg           
---------------+--------------------------------
 anon          | SELECT
 authenticated | DELETE, INSERT, SELECT, UPDATE
(2 rows)
```

- 앱은 `user_id`를 보내지 않습니다. 데이터베이스가 기본값으로 채우고, 남의 id를 적어 보내면 정책이 거절합니다.
- 막힌 수정과 삭제는 오류가 아니라 0건으로 끝납니다. 성공으로 잘못 알리지 않도록 [notesApi.js](src/lib/notesApi.js#L30-L36)가 0건을 오류로 바꿉니다.
- 로그인이 생기기 전에 쓴 노트는 `user_id`가 비어 있습니다. 누구나 읽을 수 있지만 앱에서 고치거나 지울 수 있는 사람은 없습니다.
- 길이와 상태 값은 데이터베이스도 검사합니다. 다만 앞뒤 공백은 지우지 않으므로, 공백만 있는 값을 막는 것은 화면의 검증뿐입니다.

형식이 틀린 id로 조회했을 때와, 규칙을 어긴 값(81자 제목, 없는 상태 `abc`)을 넣었을 때 같은 데이터베이스가 돌려준 오류입니다.

```text
{"code":"22P02","details":null,"hint":null,"message":"invalid input syntax for type uuid: \"abc\""}
ERROR:  new row for relation "notes" violates check constraint "notes_title_check"
ERROR:  new row for relation "notes" violates check constraint "notes_status_check"
```

운영 중인 테이블은 [add-login.sql](supabase/add-login.sql)로 바꿉니다. 새 칸과 새 정책을 먼저 넣고, 앱을 배포한 다음, 방문자의 쓰기 권한을 없앱니다. 권한을 먼저 없애면 배포가 끝날 때까지 예전 앱에서 저장할 수 없기 때문입니다.

## 환경변수와 키

Vite는 `VITE_`로 시작하는 환경변수를 빌드할 때 결과 파일에 값 그대로 적습니다. 그래서 배포 뒤에 값을 바꾸면 다시 빌드해야 하고, 들어간 값은 누구나 볼 수 있습니다. 아래는 가짜 값을 넣어 빌드하고 결과 파일에서 찾은 기록입니다. 마지막 명령의 `X-Client-Info`는 Supabase 라이브러리가 요청에 붙이는 이름입니다.

```console
$ VITE_SUPABASE_URL=https://example-project.supabase.co VITE_SUPABASE_PUBLISHABLE_KEY=dummy-publishable-key npm run build -- --outDir dist-dummy
dist-dummy/assets/index-IRI6756l.js   486.24 kB │ gzip: 141.38 kB
$ grep -o 'https://example-project.supabase.co' dist-dummy/assets/*.js
https://example-project.supabase.co
$ grep -o 'dummy-publishable-key' dist-dummy/assets/*.js
dummy-publishable-key
$ grep -c 'VITE_SUPABASE' dist-dummy/assets/*.js
0
$ grep -c 'X-Client-Info' dist/assets/*.js dist-dummy/assets/*.js
dist/assets/index-Bdae-an7.js:0
dist-dummy/assets/index-IRI6756l.js:2
```

`dist`는 값 없이 빌드한 결과입니다. `X-Client-Info`가 0건인 것처럼 Supabase 라이브러리 코드가 빠져, 아래 첫 줄의 파일이 더 작습니다. 이렇게 빌드한 앱은 빈 화면 대신 안내를 보여 줍니다. 두 빌드의 출력은 파일 크기 줄만 남겼습니다.

```text
dist/assets/index-Bdae-an7.js   266.46 kB │ gzip: 84.56 kB
환경변수 없이 빌드한 앱의 /notes: "요청에 실패했습니다. 다시 시도하세요. / Supabase 환경변수가 설정되지 않았습니다. / 다시 시도"
Supabase로 보낸 요청: 0건
```

키 파일 `.env`는 [.gitignore](.gitignore)가 제외합니다. 커밋된 적이 있는 환경 파일은 예시인 `.env.example`뿐이고, 전체 커밋 기록에서 키 모양의 문자열은 0건입니다.

```console
$ cat .gitignore
node_modules
dist
.env
.env.*
!.env.example
$ git check-ignore -v .env
.gitignore:3:.env	.env
$ git log --all --name-only --pretty=format: | sort -u | grep '\.env'
.env.example
$ git log -p --all | grep -cE 'eyJ[A-Za-z0-9_-]{20,}|sb_(publishable|secret)_[A-Za-z0-9_-]{8,}'
0
```

## 어려웠던 점과 해결

- **첫 배포에서 "Invalid API key"가 나왔습니다.** Vercel의 키 변수에 키가 아니라 Supabase URL이 들어 있었습니다. 변수 이름을 `VITE_SUPABASE_PUBLISHABLE_KEY`로 바꿔 어떤 키를 넣는지 분명하게 하고, 값을 다시 넣어 재배포했습니다. Vite는 환경변수를 빌드할 때 코드에 넣으므로, 값만 바꾸고 재배포하지 않으면 반영되지 않습니다.
- **새로고침해도 "저장했습니다" 안내가 계속 나왔습니다.** `navigate`로 넘긴 state가 브라우저 기록에 남기 때문이었습니다. `useFlashMessage`가 문구를 한 번 읽은 뒤 기록에서 지우게 했습니다.
- **Supabase는 요청이 실패해도 예외를 던지지 않습니다.** `{ data, error }`를 돌려주므로, `notesApi.js`의 `run`에서 예외로 바꿔 모든 화면이 같은 방식으로 에러를 처리하게 했습니다.

## 주의

노트는 로그인하지 않아도 누구나 읽을 수 있습니다. 개인정보는 적지 않습니다. 비밀번호 찾기와 계정 삭제 화면은 만들지 않았습니다.
