# Limpy 디자인 시스템 endpoint 가이드

## 현재 카탈로그

| 앱 | 업무 endpoint | 인증 endpoint | BFF Route Handler |
| --- | ------------- | ------------- | ----------------- |
| `apps/web` (Limpy) | 0 | 0 | 0 |

`purpleApiClient`는 동일 origin의 `/api/gateway`를 대상으로 하는 준비된 client다.
현재 backend 연결은 없다. 실제 endpoint 추가 시 이 카탈로그를 함께 갱신한다.

## 추가 규칙

1. 실제 backend method/path/input/result/error 계약을 확인한다.
2. `src/api/endpoints`에 runtime schema와 `defineEndpoint`를 선언한다.
3. 역할별 index.ts와 앱 API barrel을 갱신하고 단일 server registry allowlist에 등록한다.
4. BFF Route Handler에서 인증, CSRF, timeout/body/header 제한을 유지한다.
5. 오류 envelope는 `unwrapLocalizedBackendEnvelope`로 정규화한다.
   오류 키를 `src/api/errors/error-message-keys.ts`에 등록하고
   `messages/errors/ko.json`, `messages/errors/en.json`, `messages/errors/zh.json`을 함께 갱신한다.
6. React Query signal, query key, invalidation을 연결한다.
7. mutation의 refresh 후 replay는 backend idempotency 근거 없이는 허용하지 않는다.
8. endpoint, schema, allowlist, BFF 오류 round-trip을 검증하고 lint/typecheck/build를 실행한다.

번역 규칙은 [I18N.md](./I18N.md)를 따른다.
