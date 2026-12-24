# @repo/panda-preset

`@repo/panda-preset`은 Limpy 디자인 시스템의 디자인 토큰, semantic token, 전역 스타일, recipe,
slot recipe 원본이다. 이 패키지는 설정만 포함한다. 런타임 코드는 `@repo/styled-system`의
생성 API를 import한다.

## 책임

- 물리 토큰은 `src/tokens/`에 둔다.
- 목적 기반 color token은 `src/semantic-tokens/`에 둔다.
- 다중 variant 스타일은 `src/recipes/`에 둔다.
- 다중 part 스타일은 `src/slot-recipes/`에 둔다.
- reset 주변의 프로젝트 기본값과 접근성 스타일은 `src/global-css.ts`에 둔다.
- `src/index.ts`는 현재 export 이름(`walletAdminPreset`)으로 preset을 명시적으로 조립하고 export한다.

루트 `panda.config.ts`는 이 preset을 사용하고 다음 두 경로를 scan한다.

```text
apps/web/src/**/*.{ts,tsx}
packages/ui/src/**/*.{ts,tsx}
```

런타임 API와 타입 안전한 스타일링 API는 `packages/styled-system/generated/`에 생성된다.
생성 파일은 Git에서 제외되며 직접 수정하면 안 된다.

## 명령

```bash
pnpm panda:codegen
pnpm typecheck
pnpm build
```

루트 `prepare` script는 `pnpm install` 뒤 codegen을 실행한다. 루트 `typecheck`와 `build`
script도 먼저 재생성하므로 clean checkout에서 오래된 output을 사용할 수 없다.

## 디자인 primitive 추가 또는 변경

1. 이 패키지의 source file을 변경한다.
2. 새 source definition이 preset package API의 일부라면 `src/index.ts`에서 명시적으로
   export한다.
3. recipe 또는 slot recipe를 `src/index.ts`의 `theme.extend` 아래에 등록한다.
4. `pnpm panda:codegen`을 실행한다.
5. `@repo/styled-system/css`, `@repo/styled-system/recipes`,
   `@repo/styled-system/tokens`처럼 public generated subpath만 사용한다.
6. lint, typecheck, build를 실행한다.

Tailwind CSS를 추가하지 않고, generated file을 수정하지 않으며, 앱 전용 Panda configuration을
두 번째로 만들지 않는다.
