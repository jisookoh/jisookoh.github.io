# 디자인 시스템 워크스페이스 규칙

- Tailwind CSS를 추가하거나 사용하지 않는다.
- 프로젝트가 직접 작성하는 스타일 시스템은 Panda CSS만 사용한다.
- Ark UI primitive 위에 headless interactive UI를 만든다.
- 공개 UI는 compound component pattern으로 설계한다.
- `any`를 사용하지 않는다. `unknown`을 사용하고 값을 안전하게 좁힌다.
- 모든 컴포넌트 폴더는 자체 `index.ts`를 제공해야 한다.
- 각 패키지 루트의 public barrel은 명시적으로 유지하고 최신 상태로 둔다.
- keyboard 동작과 accessible name을 포함해 semantic HTML과 접근성을 보존한다.
- 구현 작업 후 lint, typecheck, build를 실행한다.
- 작업 요구사항이 아니면 이미 완료된 단계를 다시 작성하지 않는다.
- 구체적인 이유와 호환성 검토 없이 기존 public API를 변경하지 않는다.
- API/BFF/인증 작업 전 `docs/API_ARCHITECTURE_AGENT_GUIDE.md`를 읽고 따른다.
- endpoint 추가·변경 전 `docs/API_ENDPOINT_GUIDE.md`를 읽고 카탈로그를 함께 갱신한다.
