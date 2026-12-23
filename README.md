# Mission 1-2 · 미션 학습 노트

미션에서 배운 내용을 등록, 조회, 수정, 삭제하는 React SPA입니다.

- 배포 URL: <https://mission1-2-j663.vercel.app>
- 저장소: <https://github.com/Pikachu141695/Mission1-2>
- 배포 동작 확인 기록: [docs/deploy-check.md](docs/deploy-check.md)

## 기술 스택과 선택 이유

| 기술 | 선택 이유 |
| --- | --- |
| React 19 | 미션의 필수 조건입니다. 화면을 컴포넌트로 나누고 state로 갱신합니다. |
| React Router 7 | 새로고침 없이 주소에 따라 페이지를 바꿉니다. |
| Supabase | 노트는 제목, 내용, 상태처럼 칸이 정해진 표 형태라 관계형 데이터베이스가 맞습니다. 표를 SQL 파일로 남길 수 있고, 서버를 만들지 않고도 브라우저에서 CRUD를 할 수 있습니다. Firebase의 Firestore는 문서형이라 이 데이터에는 이점이 적습니다. |
| Vite | 개발 서버와 빌드 설정이 간단합니다. |
| 순수 CSS | 화면이 적어 스타일 라이브러리가 필요하지 않습니다. |

## 실행 방법

1. [Supabase](https://supabase.com)에서 프로젝트를 만들고 SQL Editor에서 `supabase/schema.sql`을 실행합니다.
2. `.env.example`을 `.env`로 복사하고 프로젝트 URL과 publishable(anon) 키를 넣습니다. `service_role`이나 secret 키는 넣지 않습니다. `.env`는 `.gitignore`에 있어 저장소에 올라가지 않습니다.
3. 설치하고 실행합니다.

```bash
npm install
npm run dev
```

## 배포 (Vercel)

1. Vercel에서 이 저장소를 가져옵니다.
2. Environment Variables에 `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`를 등록합니다.
3. 배포합니다. `vercel.json`이 상세 주소로 바로 접속해도 앱이 열리게 해 줍니다.

## 라우트

| 주소 | 페이지 | 역할 |
| --- | --- | --- |
| `/` | `HomePage` | 이해한 노트 수와 다시 볼 노트 |
| `/notes` | `NotesPage` | 목록 조회, 이해 상태 필터 |
| `/notes/new` | `NoteNewPage` | 등록 |
| `/notes/:id` | `NoteDetailPage` | 상세 조회, 삭제 |
| `/notes/:id/edit` | `NoteEditPage` | 수정 |
| `*` | `NotFoundPage` | 없는 주소 안내 |

모든 페이지는 `Layout` 안에 그려지므로 헤더 메뉴가 공통으로 보입니다.

## 폴더 구조

| 폴더 | 책임 |
| --- | --- |
| `src/pages/` | 라우트 하나에 대응하는 화면입니다. 어떤 데이터를 조회하고 저장 뒤 어디로 갈지 정합니다. |
| `src/components/` | 재사용 UI입니다. 데이터베이스를 모르고 props로 받은 것만 그립니다. |
| `src/hooks/` | 데이터 조회와 안내 문구처럼 React 상태가 필요한 로직입니다. |
| `src/lib/` | React와 관계없는 코드입니다. Supabase 연결, CRUD 함수, 폼 검증이 있습니다. |

## 재사용 컴포넌트 11개와 나눈 기준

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

`Layout`은 공통 틀이라 이 표에서 뺐습니다.

## props와 state, 상태를 둔 위치

- **props**는 부모가 자식에게 주는 값입니다. 받은 쪽은 바꾸지 않습니다.
- **state**는 컴포넌트가 스스로 기억하는 값입니다. 바뀌면 그 컴포넌트를 다시 그립니다.

상태는 그 값을 쓰는 컴포넌트들의 가장 가까운 공통 부모에 두었습니다.

| 상태 | 위치 | 이유 |
| --- | --- | --- |
| 입력값, 검증 에러, 제출 중, 제출 실패 | `NoteForm` | 폼 안에서만 씁니다. |
| 선택한 필터 | `NotesPage` | `FilterBar`와 `NoteList`가 함께 필요로 합니다. |
| 삭제 확인, 삭제 중, 삭제 실패 | `NoteDetailPage` | 상세 화면에서만 씁니다. |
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

## 어려웠던 점과 해결

- **첫 배포에서 "Invalid API key"가 나왔습니다.** Vercel의 키 변수에 키가 아니라 Supabase URL이 들어 있었습니다. 변수 이름을 `VITE_SUPABASE_PUBLISHABLE_KEY`로 바꿔 어떤 키를 넣는지 분명하게 하고, 값을 다시 넣어 재배포했습니다. Vite는 환경변수를 빌드할 때 코드에 넣으므로, 값만 바꾸고 재배포하지 않으면 반영되지 않습니다.
- **새로고침해도 "저장했습니다" 안내가 계속 나왔습니다.** `navigate`로 넘긴 state가 브라우저 기록에 남기 때문이었습니다. `useFlashMessage`가 문구를 한 번 읽은 뒤 기록에서 지우게 했습니다.
- **Supabase는 요청이 실패해도 예외를 던지지 않습니다.** `{ data, error }`를 돌려주므로, `notesApi.js`의 `run`에서 예외로 바꿔 모든 화면이 같은 방식으로 에러를 처리하게 했습니다.

## 주의

로그인이 없어서 배포 주소를 아는 사람은 누구나 노트를 수정하거나 삭제할 수 있습니다. 개인정보는 적지 않습니다.
