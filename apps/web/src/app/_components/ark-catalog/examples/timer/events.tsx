'use client';

// Adapted from Ark UI (MIT). See THIRD_PARTY_NOTICES.md.
import { Timer } from '@repo/ui/timer';
import { PlayIcon, RotateCcwIcon } from '@repo/ui/icons';
import { useState } from 'react';
import { showInteractionResult } from '../../../design-system-showcase/showcase-feedback';
import styles from '../../styles/timer';
export const Events = () => {
  const [ticks, setTicks] = useState(0);
  return (
    <Timer.Root
      className="stack"
      targetMs={60 * 1000}
      onComplete={() => showInteractionResult('Timer', 'Timer completed')}
      onTick={() => setTicks((t) => t + 1)}
    >
      <Timer.Area>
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
        <Timer.ActionTrigger action="start">
          <PlayIcon aria-hidden="true" size={18} /> 시작
        </Timer.ActionTrigger>
        <Timer.ActionTrigger action="reset">
          <RotateCcwIcon aria-hidden="true" size={18} /> 초기화
        </Timer.ActionTrigger>
      </Timer.Control>

      <output>경과 횟수: {ticks}</output>
    </Timer.Root>
  );
};
