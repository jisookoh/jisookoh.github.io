# Limpy

저장소 루트에서 `pnpm dev`를 실행한 뒤 `/ko`를 엽니다. 검색창에서 한글·영문 이름이나 생김새 키워드를 검색할 수 있습니다. `/`는 검색창으로 이동하고 Enter는 일치하는 컴포넌트 상세 페이지로 이동합니다.

상세 페이지는 `/ko/components/<컴포넌트>` 경로로 정적 생성(SSG)됩니다. 옵션 해시는 `/ko/components/rating-group#allowHalf=true` 또는 `/ko/components/checkbox#group-with-select-all`처럼 중복 없는 간결한 형식을 사용하며, 기존 `/ko#checkbox/group-with-select-all` 해시 주소도 자동으로 리다이렉트됩니다.

## 예제 추가와 수정

- `catalog-data.ts`의 `catalogData`는 기존 Ark UI 항목 52개와 기능 예제 474개를 유지합니다. `coverage.json`은 이 목록의 회귀 검사용 스냅샷입니다. 프로젝트에서 추가한 항목은 `projectData`에 등록합니다.
- `examples/<컴포넌트>/<예제>.tsx`에 프로젝트 컴포넌트로 예제를 작성합니다. `example-loaders.ts`의 키는 확장자를 뺀 상대 경로와 같아야 합니다. 각 폴더에 `index.ts`를 둡니다.
- `dictionary.ts`에 분류와 검색어를, `thumbnail.tsx`에 카드 그림을 추가합니다. 목록에서는 그림만 렌더링하고 상세 화면에서 선택된 예제 하나를 불러옵니다.
- `options.ts`에서 기본 예제의 옵션, 범위, 초기값을 관리합니다. 미리보기 이름과 실제 속성이 다르면 `bindings`에 연결할 API를 적습니다. 빌드 시 예제의 JSX에서 `example-parts.json`을 생성하고 `ExampleOptions`에서 배포 패키지 타입을 추출합니다.
- 예제 변경 후 개발 서버를 재시작하거나 루트에서 `pnpm catalog:build`를 실행하면 복사용 소스와 패키지가 갱신됩니다. 루트의 `pnpm dev`와 `pnpm build`는 시작할 때 자동으로 이 작업을 실행합니다.

## 코드 복사

React 탭은 현재 예제의 TSX 원본을 제공합니다. 상대 경로를 웹 앱의 `@/` 별칭으로 바꾸므로 이 프로젝트의 `apps/web/src` 안에서 사용합니다.

나머지 탭은 내려받은 `design-system-ui.tgz`를 앱 루트에서 `npm install ./design-system-ui.tgz`로 설치합니다. CSS 모듈 가져오기를 지원하는 브라우저 번들러에서 사용합니다. Angular는 17 이상, Vue는 3, JavaScript는 Vite 기준입니다. `mount(host, example)`은 예제의 React 트리를 만들고 정리 함수를 반환합니다. 탭의 코드는 이 함수를 각 환경의 수명 주기에 연결합니다. 폼 값이나 문구를 직접 바꾸려면 예제 원본을 수정하고 패키지를 다시 빌드합니다.

`scripts/build-catalog.mjs`가 만드는 `apps/web/public/catalog`에는 등록된 예제의 소스와 번들만 공개됩니다. 예제에 비공개 정보를 넣지 마세요. 출처와 라이선스는 루트의 `THIRD_PARTY_NOTICES.md`를 참조하세요.
