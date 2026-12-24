'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Button } from '@repo/ui/button';
import { Timer } from '@repo/ui/timer';
import { PauseIcon, PlayIcon } from '@repo/ui/icons';
import styles from '../../styles/timer';
import type { ExampleOptions } from '../../options';

export function Basic({
  size = 'md',
  variant = 'outline',
}: ExampleOptions = {}) {
  return (
    <Timer.Root
      size={size}
      variant={variant === 'subtle' ? 'subtle' : 'outline'}
      className="stack"
      targetMs={60 * 60 * 1000}
      startMs={40 * 60 * 1000}
    >
      <Timer.Area>
        <div className={styles.ItemGroup}>
          <Timer.Item type="days" />
          <span className={styles.ItemLabel}>일</span>
        </div>
        <Timer.Separator>:</Timer.Separator>
        <div className={styles.ItemGroup}>
          <Timer.Item type="hours" />
          <span className={styles.ItemLabel}>시간</span>
        </div>
        <Timer.Separator>:</Timer.Separator>
        <div className={styles.ItemGroup}>
          <Timer.Item type="minutes" />
          <span className={styles.ItemLabel}>분</span>
        </div>
        <Timer.Separator>:</Timer.Separator>
        <div className={styles.ItemGroup}>
          <Timer.Item type="seconds" />
          <span className={styles.ItemLabel}>초</span>
        </div>
      </Timer.Area>
      <Timer.Control className="hstack">
        <Timer.ActionTrigger action="start" asChild>
          <Button size={size} visual="outline">
            <PlayIcon aria-hidden="true" size={16} /> 재생
          </Button>
        </Timer.ActionTrigger>
        <Timer.ActionTrigger action="resume" asChild>
          <Button size={size} visual="outline">
            <PlayIcon aria-hidden="true" size={16} /> 계속
          </Button>
        </Timer.ActionTrigger>
        <Timer.ActionTrigger action="pause" asChild>
          <Button size={size} visual="outline">
            <PauseIcon aria-hidden="true" size={16} /> 일시 정지
          </Button>
        </Timer.ActionTrigger>
      </Timer.Control>
    </Timer.Root>
  );
}
