# Limpy 디자인 시스템 API 아키텍처

이 프로젝트는 역할별로 분리된 API 패키지 경계를 유지한다.
브라우저는 동일 origin BFF만 호출하며 token과 server runtime은 브라우저에 노출하지 않는다.
`@repo/api-core`는 transport/framework 독립이고,
`api-browser`/`api-react-query`는 `api-server`에 의존하지 않는다.
업무 endpoint는 `defineEndpoint`로 선언하고 server registry allowlist에 등록한다.
새 backend 계약을 추정하지 않는다. Mutation replay는 기본적으로 금지한다.
인증/권한 오류와 refresh 판단은 메시지 번역과 분리한다.

현재 `apps/web`(Limpy)은 초기 앱으로 browser API client와 React Query Provider만 준비되어 있다.
업무/인증 endpoint와 BFF Route Handler는 아직 등록되어 있지 않다.
endpoint 작업은 [API_ENDPOINT_GUIDE.md](./API_ENDPOINT_GUIDE.md)를 따른다.

이 프로젝트는 기본 한국어와 영어/중국어 i18n을 포함한다.
기존 한글 transport fallback은 호환성을 위해 유지하며 사용자 UI에서는
알려진 오류 키와 status를 [I18N.md](./I18N.md)의 앱별 JSON으로 번역한다.
BFF normalizer는 `unwrapLocalizedBackendEnvelope`로 알려진 messageKey만 전달한다.
`ApiError` wire/public API는 변경하지 않는다.
공용 패키지에서 앱 번역 JSON이나 next-intl을 import하지 않는다.
