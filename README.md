# Mission 1-2 · 미션 학습 노트

미션에서 배운 내용을 등록, 조회, 수정, 삭제하는 React SPA입니다.

- 배포 URL: <https://mission1-2-j663.vercel.app>
- 저장소: <https://github.com/Pikachu141695/Mission1-2>

## 기술 스택

React 19, React Router 7, Supabase, Vite, 순수 CSS

## 실행 방법

1. [Supabase](https://supabase.com)에서 프로젝트를 만들고 SQL Editor에서 `supabase/schema.sql`을 실행합니다.
2. `.env.example`을 `.env`로 복사하고 프로젝트 URL과 publishable(anon) 키를 넣습니다. `service_role`이나 secret 키는 넣지 않습니다.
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

| 주소 | 화면 |
| --- | --- |
| `/` | 홈: 이해한 노트 수, 다시 볼 노트 |
| `/notes` | 목록, 이해 상태 필터 |
| `/notes/new` | 등록 |
| `/notes/:id` | 상세, 삭제 |
| `/notes/:id/edit` | 수정 |
| 그 밖의 주소 | Not Found |

## 폴더 구조

```text
src/
├─ pages/       라우트 단위 화면
├─ components/  재사용 컴포넌트
├─ hooks/       데이터 조회 훅 (useRequest, useNotes, useNote)
└─ lib/         Supabase 연결, CRUD 함수, 폼 검증
```

## 주의

로그인이 없어서 배포 주소를 아는 사람은 누구나 노트를 수정하거나 삭제할 수 있습니다. 개인정보는 적지 않습니다.
