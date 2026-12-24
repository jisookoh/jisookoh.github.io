import type { ReactNode } from 'react';

import { showcaseStyles as styles } from './design-system-showcase.styles';

export const sizes = ['sm', 'md', 'lg'] as const;

const labels: Record<string, string> = {
  countdown: '카운트다운',
  disabled: '비활성',
  'double click': '두 번 클릭',
  explicit: '버튼으로 편집',
  formatted: '서식 적용',
  'half step': '반 단위',
  horizontal: '가로',
  interactive: '직접 조작',
  masked: '입력값 가리기',
  multiple: '여러 항목',
  'non-modal': '비모달',
  'numeric OTP': '숫자 인증번호',
  pulse: '깜빡임',
  range: '범위',
  'read only': '읽기 전용',
  'single + markers': '단일 값과 눈금',
  single: '단일 선택',
  static: '정적',
  'step + scrub': '버튼과 드래그',
  stopwatch: '초시계',
  style: '스타일',
  vertical: '세로',
  'circular + indeterminate': '원형과 진행 중',
  'context menu': '상황별 메뉴',
  linear: '막대형',
  options: '선택 항목',
  sm: '작게',
  md: '보통',
  lg: '크게',
  solid: '채움',
  outline: '테두리',
  ghost: '투명',
  danger: '위험',
  primary: '강조',
  success: '성공',
  warning: '경고',
  info: '정보',
  circle: '원형',
  rounded: '둥근 모서리',
  email: '이메일',
  push: '푸시 알림',
  none: '없음',
  dark: '다크',
  light: '라이트',
  system: '시스템',
  daily: '매일',
  weekly: '매주',
  monthly: '매월',
  pill: '알약형',
  underline: '밑줄',
  subtle: '은은한 배경',
  neutral: '기본',
  enclosed: '박스형',
  line: '선형',
  plain: '기본',
};
export function displayLabel(value: string) {
  return labels[value] ?? value;
}

export function ShowcaseSection({
  children,
  description,
  id,
  kicker,
  title,
}: {
  children: ReactNode;
  description: string;
  id: string;
  kicker: string;
  title: string;
}) {
  const titleId = `${id}-title`;
  return (
    <section aria-labelledby={titleId} className={styles.section} id={id}>
      <header className={styles.sectionHeader}>
        <p className={styles.sectionKicker}>{kicker}</p>
        <h2 className={styles.sectionTitle} id={titleId}>
          {title}
        </h2>
        <p className={styles.sectionDescription}>{description}</p>
      </header>
      <div className={styles.componentGrid}>{children}</div>
    </section>
  );
}

export function ShowcaseCard({
  children,
  description,
  id,
  interactive = false,
  name,
}: {
  children: ReactNode;
  description: string;
  id: string;
  interactive?: boolean;
  name: string;
}) {
  const titleId = `${id}-title`;
  return (
    <article aria-labelledby={titleId} className={styles.card} id={id}>
      <header className={styles.cardHeader}>
        <h3 className={styles.cardTitle} id={titleId}>
          {name}
        </h3>
        <p className={styles.cardDescription}>{description}</p>
      </header>
      {interactive ? (
        <p className={styles.interactionHint}>직접 조작 가능 · 결과는 화면과 토스트로 확인</p>
      ) : null}
      <div className={styles.demoSurface}>{children}</div>
    </article>
  );
}

export function VariantRow({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div className={styles.matrix}>
      <p className={styles.matrixLabel}>{displayLabel(label)}</p>
      <div className={styles.matrixRow}>{children}</div>
    </div>
  );
}
