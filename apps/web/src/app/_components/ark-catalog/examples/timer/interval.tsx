'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Timer } from '@repo/ui/timer';
import { PauseIcon, PlayIcon, RotateCcwIcon } from '@repo/ui/icons';
import styles from '../../styles/timer';
export const Interval = () => (
  <Timer.Root className="stack" interval={100} targetMs={60 * 1000}>
    <Timer.Area>
      <div className={styles.ItemGroup}>
        <Timer.Item type="seconds" />
        <span className={styles.ItemLabel}>초</span>
      </div>
      <Timer.Separator>.</Timer.Separator>
      <div className={styles.ItemGroup}>
        <Timer.Item type="milliseconds" />
        <span className={styles.ItemLabel}>ms</span>
      </div>
    </Timer.Area>
    <Timer.Control className="hstack">
      <Timer.ActionTrigger action="start">
        <PlayIcon aria-hidden="true" size={18} /> 시작
      </Timer.ActionTrigger>
      <Timer.ActionTrigger action="pause">
        <PauseIcon aria-hidden="true" size={18} /> 일시 정지
      </Timer.ActionTrigger>
      <Timer.ActionTrigger action="reset">
        <RotateCcwIcon aria-hidden="true" size={18} /> 초기화
      </Timer.ActionTrigger>
    </Timer.Control>
  </Timer.Root>
);
